const topic = document.querySelector("#topic");
const subject = document.querySelector("#subject");
const duration = document.querySelector("#duration");
const para = document.querySelector("#result");
const btn = document.querySelector("#btn");


subject.addEventListener("change", () => {
    console.log(subject.value);
});


topic.addEventListener("input", () => {
    console.log(topic.value);
});


btn.addEventListener("click", () => {
    para.textContent = `📚 You're studying ${topic.value} for ${duration.value} minutes.`;
});