//console.log(document.getElementById("myParagraph"))
document
  .getElementById("changeTextButton")
  .addEventListener(`click`, function () {
    document.getElementById("myParagraph").innerHTML =
      "This is a changed value!!!";
  });
document
  .getElementById("highlightFirstCity")
  .addEventListener(`click`, function () {
    let citylist = document.getElementById("citiesList");
    console.log(citylist.firstElementChild);
    citylist.firstElementChild.classList.add("highlight");
  });

document
  .getElementById("changeTextButton")
  .addEventListener(`click`, function () {
    document.getElementById("myParagraph").innerHTML =
      "This is a changed value!!!";
  });
document
  .getElementById("highlightFirstCity")
  .addEventListener(`click`, function () {
    let citylist = document.getElementById("citiesList");
    console.log(citylist.firstElementChild);
    citylist.firstElementChild.classList.add("highlight");
  });