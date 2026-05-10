const KLAVIYO_SUBSCRIBE_ENDPOINT = 'https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs';
const KLAVIYO_PROFILE_ENDPOINT = 'https://a.klaviyo.com/api/profile-import';
const DEFAULT_REVISION = '2026-04-15';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

export async function onRequest({ request, env }) {
  try {
    if (request.method === 'GET') {
      return json({
        ok: true,
        service: 'ptrnlabs-waitlist',
        configured: Boolean(env.KLAVIYO_PRIVATE_API_KEY && env.KLAVIYO_LIST_ID),
      });
    }

    if (request.method !== 'POST') {
      return json({ message: 'Method not allowed.' }, 405);
    }

    const url = new URL(request.url);

    if (url.searchParams.get('debug') === '1') {
      return json({
        ok: true,
        method: request.method,
        configured: Boolean(env.KLAVIYO_PRIVATE_API_KEY && env.KLAVIYO_LIST_ID),
      });
    }

    if (!env.KLAVIYO_PRIVATE_API_KEY || !env.KLAVIYO_LIST_ID) {
      return json({ message: 'Email capture is not configured yet.' }, 500);
    }

    let payload;

    try {
      payload = await request.json();
    } catch {
      return json({ message: 'Please enter a valid email address.' }, 400);
    }

    const email = String(payload.email || '').trim().toLowerCase();
    const name = String(payload.name || '').trim().replace(/\s+/g, ' ').slice(0, 120);
    const honeypot = String(payload.company || '').trim();

    if (honeypot) {
      return json({ message: "You're on the list. Watch your inbox for launch updates." });
    }

    if (!emailPattern.test(email)) {
      return json({ message: 'Please enter a valid email address.' }, 400);
    }

    if (!name) {
      return json({ message: 'Please enter your name.' }, 400);
    }

    const subscribedAt = new Date().toISOString();
    const source = String(payload.source || 'reclaim-landing-page').slice(0, 80);
    const path = String(payload.path || '/reclaim/').slice(0, 120);
    const [firstName, ...lastNameParts] = name.split(' ');
    const lastName = lastNameParts.join(' ');
    const klaviyoHeaders = {
      Authorization: `Klaviyo-API-Key ${env.KLAVIYO_PRIVATE_API_KEY}`,
      Accept: 'application/vnd.api+json',
      'Content-Type': 'application/vnd.api+json',
      revision: env.KLAVIYO_REVISION || DEFAULT_REVISION,
    };

    const profilePayload = {
      data: {
        type: 'profile',
        attributes: {
          email,
          first_name: firstName,
          ...(lastName ? { last_name: lastName } : {}),
          properties: {
            full_name: name,
            signup_source: source,
            signup_path: path,
            signup_product: 'Reclaim',
            signup_timestamp: subscribedAt,
          },
        },
      },
    };

    const klaviyoPayload = {
      data: {
        type: 'profile-subscription-bulk-create-job',
        attributes: {
          custom_source: source,
          profiles: {
            data: [
              {
                type: 'profile',
                attributes: {
                  email,
                  subscriptions: {
                    email: {
                      marketing: {
                        consent: 'SUBSCRIBED',
                      },
                    },
                  },
                },
              },
            ],
          },
        },
        relationships: {
          list: {
            data: {
              type: 'list',
              id: env.KLAVIYO_LIST_ID,
            },
          },
        },
      },
    };

    let profileResponse;
    let subscribeResponse;

    try {
      profileResponse = await fetch(KLAVIYO_PROFILE_ENDPOINT, {
        method: 'POST',
        headers: klaviyoHeaders,
        body: JSON.stringify(profilePayload),
      });

      subscribeResponse = await fetch(KLAVIYO_SUBSCRIBE_ENDPOINT, {
        method: 'POST',
        headers: klaviyoHeaders,
        body: JSON.stringify(klaviyoPayload),
      });
    } catch (error) {
      console.error('Klaviyo request failed', error);
      return json({ message: 'We could not reach Klaviyo. Please try again.' }, 400);
    }

    if (!profileResponse.ok) {
      const detail = await profileResponse.text();
      console.error('Klaviyo profile upsert failed', profileResponse.status, detail);
      return json(
        { message: `Klaviyo rejected the profile update. Check the API key scopes. (${profileResponse.status})` },
        400,
      );
    }

    if (!subscribeResponse.ok) {
      const detail = await subscribeResponse.text();
      console.error('Klaviyo subscribe failed', subscribeResponse.status, detail);
      return json(
        { message: `Klaviyo rejected the signup. Check the API key scopes and list ID. (${subscribeResponse.status})` },
        400,
      );
    }

    return json({ message: "You're on the list. Watch your inbox for launch updates." }, 202);
  } catch (error) {
    console.error('Waitlist function failed', error);
    return json({ message: 'Email capture is temporarily unavailable. Please try again.' }, 500);
  }
}
