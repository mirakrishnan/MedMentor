#!/usr/bin/env python3
"""
Firestore security rules test suite.

Run:  python3 test/firestore-rules.test.py

Evaluates firestore.rules through the Firebase Rules API, which is the same
engine that enforces them in production — so a pass here means the deployed
behaviour, not an approximation of it.

This suite exists because the rules silently expired. The project ran on
Firebase's default test-mode block, `allow read, write: if request.time <
timestamp.date(2026, 9, 6)`, which granted the whole database to anyone until
that date and denied everyone after it. It went unnoticed for six weeks
because nothing ever asserted what the rules were supposed to do.

Authentication uses the Firebase CLI's stored credentials, so run
`firebase login` first.
"""
import json, os, sys, urllib.request, urllib.error

PROJECT = "medmentor-c9db1"
NOW = "2026-10-21T12:00:00Z"   # fixed so a date-dependent rule cannot pass by luck
CLIENT_ID = "563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com"
CLIENT_SECRET = "j9iVZfS8kkCEFUPaAeJV0sAi"   # public constants from firebase-tools


def access_token():
    cfg = os.path.expanduser("~/.config/configstore/firebase-tools.json")
    if not os.path.exists(cfg):
        sys.exit("No Firebase CLI credentials found. Run: firebase login")
    refresh = json.load(open(cfg))["tokens"]["refresh_token"]
    body = urllib.parse.urlencode({
        "client_id": CLIENT_ID, "client_secret": CLIENT_SECRET,
        "refresh_token": refresh, "grant_type": "refresh_token"}).encode()
    r = json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", data=body))
    return r["access_token"]


def case(label, expectation, method, path, uid="alice", data=None, before=None):
    """before = the document as it already exists, for update/delete rules."""
    request = {"path": f"/databases/(default)/documents/{path}", "method": method, "time": NOW}
    if uid:
        request["auth"] = {"uid": uid, "token": {"email": "a@b.c"}}
    if data is not None:
        request["resource"] = {"data": data}
    test = {"expectation": expectation, "request": request}
    if before is not None:
        test["resource"] = {"data": before}
    return label, test


def run(source, cases):
    body = {"source": {"files": [{"name": "firestore.rules", "content": source}]},
            "testSuite": {"testCases": [t for _, t in cases]}}
    req = urllib.request.Request(
        f"https://firebaserules.googleapis.com/v1/projects/{PROJECT}:test",
        data=json.dumps(body).encode(),
        headers={"Authorization": f"Bearer {access_token()}", "Content-Type": "application/json"})
    try:
        results = json.load(urllib.request.urlopen(req)).get("testResults", [])
    except urllib.error.HTTPError as e:
        sys.exit(f"Rules API error {e.code}: {e.read().decode()[:400]}")

    failures = 0
    for (label, test), result in zip(cases, results):
        passed = result.get("state") == "SUCCESS"
        failures += not passed
        detail = "" if passed else "  " + "; ".join(result.get("debugMessages", []))[:140]
        print(f"  {'ok  ' if passed else 'FAIL'} expect {test['expectation']:<5} {label}{detail}")
    return failures


EXISTING = {"uid": "alice", "email": "a@b.c", "plan": "free", "progress": {"xp": 10}}

CASES = [
    # The app must work at all. These two caught the expiry outage.
    case("a signed-in student reads their own document", "ALLOW", "get", "users/alice"),
    case("a signed-in student saves their own progress", "ALLOW", "update", "users/alice",
         data={**EXISTING, "progress": {"xp": 99}}, before=EXISTING),

    # Isolation between accounts.
    case("cannot read another student's document", "DENY", "get", "users/bob"),
    case("signed out, cannot read anything", "DENY", "get", "users/alice", uid=None),
    case("cannot create a document under another uid", "DENY", "create", "users/alice",
         data={"uid": "bob", "plan": "free"}),

    # The paid entitlement. Without these the paywall is decorative.
    case("new account may declare itself free", "ALLOW", "create", "users/alice",
         data={"uid": "alice", "plan": "free"}),
    case("new account may not declare itself Pro", "DENY", "create", "users/alice",
         data={"uid": "alice", "plan": "pro"}),
    case("cannot self-grant Pro on update", "DENY", "update", "users/alice",
         data={**EXISTING, "plan": "pro"}, before=EXISTING),
    case("cannot smuggle in a Stripe subscription id", "DENY", "update", "users/alice",
         data={**EXISTING, "stripeSubscriptionId": "sub_x"}, before=EXISTING),

    # Everything else is closed.
    case("cannot delete an account from the client", "DENY", "delete", "users/alice",
         before=EXISTING),
    case("cannot write premium content", "DENY", "create", "content/q1", data={"x": 1}),
    case("unmatched collections are denied", "DENY", "get", "secrets/x"),
]

if __name__ == "__main__":
    import urllib.parse
    rules = open(os.path.join(os.path.dirname(__file__), "..", "firestore.rules")).read()
    print(f"firestore.rules — {len(CASES)} cases\n")
    failed = run(rules, CASES)
    print()
    if failed:
        sys.exit(f"{failed} of {len(CASES)} cases did not behave as expected")
    print(f"all {len(CASES)} cases behave as expected")
