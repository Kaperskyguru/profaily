import assert from "node:assert/strict";
import { API_URL, APP_URL, isAppLink, isOAuthStartLink, links, oauthUrl, withCampaignParams } from "./links";

const tagged = "?utm_source=qa&utm_medium=cpc&utm_campaign=launch-week&utm_term=scheduler&utm_content=hero&ref=newsletter&fbclid=drop&gclid=drop";

assert.equal(withCampaignParams(links.register, ""), links.register);
assert.equal(withCampaignParams(links.login, "?fbclid=abc&gclid=def"), links.login);
assert.equal(withCampaignParams("/pricing", tagged), "/pricing");
assert.equal(withCampaignParams(links.status, tagged), links.status);
assert.equal(withCampaignParams("mailto:support@useprofaily.com", tagged), "mailto:support@useprofaily.com");
assert.equal(withCampaignParams("https://app.useprofaily.com.evil/auth/register", tagged), "https://app.useprofaily.com.evil/auth/register");
assert.equal(withCampaignParams(`${API_URL}/auth/google/extra`, tagged), `${API_URL}/auth/google/extra`);
assert.equal(withCampaignParams(`${API_URL}/auth/not-a-provider`, tagged), `${API_URL}/auth/not-a-provider`);

assert.equal(oauthUrl("google"), `${API_URL}/auth/google`);
assert.equal(oauthUrl("tiktok", ""), `${API_URL}/auth/tiktok`);

const register = withCampaignParams(links.register, tagged);
const registerUrl = new URL(register);
assert.equal(registerUrl.origin + registerUrl.pathname, links.register);
assert.equal(registerUrl.searchParams.get("utm_source"), "qa");
assert.equal(registerUrl.searchParams.get("utm_medium"), "cpc");
assert.equal(registerUrl.searchParams.get("utm_campaign"), "launch-week");
assert.equal(registerUrl.searchParams.get("utm_term"), "scheduler");
assert.equal(registerUrl.searchParams.get("utm_content"), "hero");
assert.equal(registerUrl.searchParams.get("ref"), "newsletter");
assert.equal(registerUrl.searchParams.get("fbclid"), null);
assert.equal(registerUrl.searchParams.get("gclid"), null);
assert.deepEqual([...registerUrl.searchParams.keys()], ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref"]);
assert.equal(withCampaignParams(register, tagged), register);

assert.equal(withCampaignParams(links.login, "?utm_source=first&utm_source=second"), `${links.login}?utm_source=first`);
assert.equal(withCampaignParams(links.login, "?utm_source=&utm_medium=%20%20&ref=ok"), `${links.login}?ref=ok`);
assert.equal(new URL(withCampaignParams(links.login, "?utm_source=hello%20world")).searchParams.get("utm_source"), "hello world");

const appHome = withCampaignParams(links.app, "?utm_source=qa");
assert.equal(appHome, `${APP_URL}/?utm_source=qa`);
assert.equal(new URL(withCampaignParams(links.privacy, "?ref=newsletter")).searchParams.get("ref"), "newsletter");

const oauth = withCampaignParams(`${oauthUrl("google")}?tz=America%2FLos_Angeles`, "?utm_source=qa&ref=newsletter");
const oauthUrlParsed = new URL(oauth);
assert.equal(oauthUrlParsed.pathname, new URL(oauthUrl("google")).pathname);
assert.equal(oauthUrlParsed.searchParams.get("tz"), "America/Los_Angeles");
assert.equal(oauthUrlParsed.searchParams.get("utm_source"), "qa");
assert.equal(oauthUrlParsed.searchParams.get("ref"), "newsletter");
assert.equal(oauthUrl("instagram", "?utm_campaign=launch-week"), `${API_URL}/auth/instagram?utm_campaign=launch-week`);

assert.equal(isAppLink(links.register), true);
assert.equal(isAppLink(links.privacy), true);
assert.equal(isAppLink(links.status), false);
assert.equal(isAppLink(`${API_URL}/auth/google`), false);
assert.equal(isOAuthStartLink(oauthUrl("google")), true);
assert.equal(isOAuthStartLink(oauthUrl("facebook")), true);
assert.equal(isOAuthStartLink(links.register), false);
assert.equal(isAppLink("https://app.example.test/auth/register", "https://app.example.test"), true);
assert.equal(isAppLink("https://app.example.test/other", "https://app.example.test/app"), false);
assert.equal(isAppLink("https://app.example.test/app/auth/login", "https://app.example.test/app"), true);

console.log("campaign tests passed");
