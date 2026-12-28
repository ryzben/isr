// Text of data/schools.json: the static copy of the listings that the site uses
// only while the database can't be reached. Public fields only, one school per
// block, sorted by id so that a refresh gives a readable diff.
const FIELDS = [
  "id", "name", "city", "state", "address", "phone", "email", "website", "grades", "programs",
  "tuition_range", "description", "enrollment", "photo_url", "photos", "verified",
  "accreditation", "accreditation_source", "accreditation_checked",
  "source", "source_url", "last_checked", "created_at", "updated_at",
];

// Hidden listings (status "rejected") never go in, whoever reads the table.
export function staticSchools(schools, { email = false } = {}) {
  const rows = schools
    .filter((s) => s && s.id && s.status !== "rejected")
    .sort((a, b) => String(a.id).localeCompare(String(b.id)))
    .map((s) => Object.fromEntries(FIELDS
      .filter((k) => (k !== "email" || email) && s[k] != null && s[k] !== "" && !(Array.isArray(s[k]) && !s[k].length))
      .map((k) => [k, s[k]])));
  return `${JSON.stringify(rows, null, 2)}\n`;
}
