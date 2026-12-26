
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("studentName");
const schoolInput = document.getElementById("schoolName");
const courseInput = document.getElementById("course");

const formMessage = document.getElementById("formMessage");
const cardResult = document.getElementById("cardResult");

const cardStudentName = document.getElementById("cardStudentName");
const cardSchoolName = document.getElementById("cardSchoolName");
const cardCourse = document.getElementById("cardCourse");

form.addEventListener("submit", function(event) {
  event.preventDefault(); 

  const name = nameInput.value.trim();
  const school = schoolInput.value.trim();
  const course = courseInput.value.trim();

  if (name === "" || school === "" || course === "") {
    formMessage.textContent = "Please fill in all fields.";

    cardResult.hidden = true;
    return;
  }
  formMessage.textContent = "";
 cardStudentName.textContent = name; cardSchoolName.textContent = school;
  cardCourse.textContent = course;
 cardResult.hidden = false;
});
