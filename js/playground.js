// ---------- E. Objects ----------
const record = {
  id: 1,
  course: "CIT331",
  type: "Quiz",
  obtained: 8,
  total: 10,
  tags: ["web"],
  meta: { room: "Lab 2" },
};
 
show("E1", record.course);
record.obtained = 9;
record.date = "2026-11-02";
delete record.tags;
show("E2", record);
 
const key = "type";
show("E3", record[key]);
show("E4", "tags" in record);
