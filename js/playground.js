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
// ---------- F. Methods and this ----------
const student = {
  name: "Ayesha",
  marks: [],
  addMark(mark) {
    this.marks.push(mark);
    return this;
  },
  average() {
    let sum = 0;
    for (const m of this.marks) sum += m;
    return sum / this.marks.length;
  },
};
 
student.addMark(80).addMark(90);
show("F1", student.average());
 
const broken = {
  label: "arrow",
  read: () => this.label,
};
show("F2", broken.read());
// ---------- G. Destructuring and spread ----------
const { course, obtained: got, remark = "none" } = record;
show("G1", `${course} ${got} ${remark}`);
 
const copy = { ...record, obtained: 10 };
show("G2", record.obtained + " vs " + copy.obtained);
 
const same = record;
same.obtained = 1;
show("G3", record.obtained);
// ---------- H. Optional chaining and ?? ----------
show("H1", record.meta?.room);
show("H2", record.owner?.name);
show("H3", 0 || "default");
show("H4", 0 ?? "default");
// ---------- I. JSON ----------
const text = JSON.stringify(record);
show("I1", text);
 
const back = JSON.parse(text);
show("I2", back.course);
 
try {
  JSON.parse("{'bad': 1}");
} catch (error) {
  show("I3", error.name);
}
 
const prices = { tea: 120, coffee: 250 };
for (const [item, price] of Object.entries(prices)) {
  show("I4 " + item, price);
}
