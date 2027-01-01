// Mirror the navigation request's claims without selecting a tenant for
// accounts that belong to multiple organizations.
export function fulfillSession(route, identity) {
  if (route.request().method() !== "GET") throw new Error("Expected a session read");
  if (!identity) return route.fulfill({ status: 401, json: { error: "UNAUTHENTICATED" } });

  const { user, memberships } = identity;
  const active = memberships.filter((membership) => membership.status === "active");
  const selected = active.length === 1 ? active[0] : null;
  return route.fulfill({ json: {
    userId: user.id,
    email: user.email,
    displayName: user.profile?.displayName ?? null,
    ageEligible: null,
    membershipStatus: active.length ? "active" : "none",
    organizationId: selected?.organizationId ?? null,
    organizationVerificationState: "unverified",
    role: selected?.role ?? null,
    delegatedPermissions: [],
    stateLicenseEligibility: null,
    adminScope: user.platformRoles.includes("admin") ? "platform" : null,
  } });
}
