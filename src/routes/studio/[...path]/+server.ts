import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { RequestHandler } from './$types';

// Keep the existing adapter-node listener and all site routes intact. Load the
// studio's private runtime and its dependencies only on a studio request.
const moduleURL = pathToFileURL(resolve('studio/endpoint.mjs')).href;
const handle: RequestHandler = async ({ request }) => {
	const { serve } = await import(/* @vite-ignore */ moduleURL);
	return serve(request);
};

export const GET = handle;
export const POST = handle;
