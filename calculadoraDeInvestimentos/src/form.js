export function validateForm(element) {
  const container = element.parentElement.parentElement;
  const div = element.parentElement;

  if (
    (Number(element.value) < 0 ||
      isNaN(element.value.replace(",", ".")) ||
      element.value.trim() === "") &&
    container.getElementsByTagName("p").length === 0
  ) {
    container.getElementsByTagName("p").length;
    div.classList += " error";
    const span = document.createElement("p");
    span.innerText = "Preencha os campos corretamente";
    span.classList =
      "text-red-400 font-normal text-sm bg-red-600/40 inline px-2 rounded-md";
    container.appendChild(span);
  } else if (
    element.value.replace(",", ".") >= 0 &&
    !isNaN(element.value.replace(",", ".")) &&
    element.value.trim() !== "" &&
    container.getElementsByTagName("p").length > 0
  ) {
    container.removeChild(container.getElementsByTagName("p")[0]);
    div.classList.remove("error");
  }
}
