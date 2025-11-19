function initSlider(sliderContainerClassName, { allowKeyboard = false }) {
  const sliderContainer = sliderContainerClassName.querySelector(".slider__container"),
    sliderContainerInner = sliderContainer.querySelector(".slider__container-inner");

  const sliderPrev = sliderContainerClassName.querySelector(".slider__prev"),
    sliderNext = sliderContainerClassName.querySelector(".slider__next");

  const slidesCount = sliderContainerInner.childElementCount;
  let currentSlide = 0;
  let transform = 0;

  sliderNext.addEventListener("click", () => {
    if (currentSlide === slidesCount - 1) {
      setSlide(0);
    } else {
      setSlide(++currentSlide);
    }
  });

  sliderPrev.addEventListener("click", () => {
    if (currentSlide === 0) {
      currentSlide = slidesCount - 1;
      setSlide(currentSlide);
    } else {
      setSlide(--currentSlide);
    }
  });

  (function updateDots() {
    const sliderNavigationContainer = sliderContainerClassName.querySelector(".slider__navigation");

    [...Array(slidesCount).keys()].forEach((_item, index) => {
      const div = document.createElement("div");
      if (index === 0) {
        div.classList.add("active");
      }
      div.setAttribute("data-slide-index", index + 1);

      sliderNavigationContainer.appendChild(div);
    });
  })();

  (function updateTabs() {
    const sliderTabsContainer = sliderContainerClassName.querySelector(".slider__tabs");
    const slides = sliderContainerInner.children;

    for (let i = 0; i <= slides.length - 1; ++i) {
      const slide = slides[i];
      const slideTitle = slide.getAttribute("data-title");

      const div = document.createElement("div");
      if (i === 0) {
        div.classList.add("active");
      }
      div.innerText = slideTitle;
      div.setAttribute("data-slide-index", i + 1);

      sliderTabsContainer.appendChild(div);
    }
  })();

  const sliderNavigation = sliderContainerClassName.querySelectorAll(".slider__navigation div"),
    sliderTabs = sliderContainerClassName.querySelectorAll(".slider__tabs div");

  [sliderTabs, sliderNavigation].forEach((collection) => {
    collection.forEach((button, index) => {
      button.addEventListener("click", () => {
        setSlide(index);
      });
    });
  });

  function setSlide(slideIndex) {
    currentSlide = slideIndex;
    transform = 100 * currentSlide;

    sliderContainerInner.style.transform = `translateX(-${transform}%)`;

    updateClass([...sliderTabs, ...sliderNavigation], slideIndex);
  }

  function updateClass(collection, index) {
    for (let item of collection) {
      let elementSlideIndex = item.getAttribute("data-slide-index");

      if (elementSlideIndex !== index) {
        item.classList.remove("active");
      }

      if (Number(elementSlideIndex - 1) === index) {
        item.classList.add("active");
      }
    }
  }

  // это по приколу))0
  allowKeyboard &&
    document.addEventListener("keydown", function (event) {
      if (event.code == "ArrowLeft") {
        if (currentSlide === 0) {
          setSlide(slidesCount - 1);
        } else {
          setSlide(--currentSlide);
        }
      }

      if (event.code == "ArrowRight") {
        if (currentSlide === slidesCount - 1) {
          setSlide(0);
        } else {
          setSlide(++currentSlide);
        }
      }
    });
}
