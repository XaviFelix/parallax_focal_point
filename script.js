gsap.registerPlugin(ScrollTrigger);

const panels = gsap.utils.toArray(".text-panel");
const PANEL_COUNT = panels.length;

const splitScroll = document.querySelector(".split-scroll");

panels.forEach((panel, i) => {
  const segStart = i / 5;       
  const segEnd   = (i + 1) / 5; 
  const segMid   = (segStart + segEnd) / 2;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: splitScroll,
      start: `top+=${segStart * 100}% top`,
      end:   `top+=${segEnd   * 100}% top`,
      scrub: true,
    },
  });

  tl.fromTo(panel,
    { opacity: 0, y: 28 },
    { opacity: 1, y: 0,  ease: "power2.out", duration: 0.5 }
  ).to(panel,
    { opacity: 0, y: -28, ease: "power2.in",  duration: 0.5 }
  );
});


// PARALLAX

const scene  = document.querySelector(".parallax-scene");
const focal  = document.querySelector(".focal-point");
const cpu    = document.querySelector(".cpu");
const gpu    = document.querySelector(".gpu");
const ramC   = document.querySelector(".ram-c");
const ramD   = document.querySelector(".ram-d");

let componentTL = null;

function setupComponentAnimation() {
  if (componentTL) {
    componentTL.kill();
  }

  const w = window.innerWidth;
  const h = window.innerHeight;

  const fL = w / 2 - focal.offsetWidth  / 2;
  const fT = h / 2 - focal.offsetHeight / 2;

  const slots = {
    cpu:  { x: fL + 25,  y: fT + 25  },
    gpu:  { x: fL + 0,   y: fT + -55 },
    ramC: { x: fL + 210, y: fT + 15  },
    ramD: { x: fL + 240, y: fT + 15  },
  };

  const starts = {
    cpu:  { x: -110,        y: -110    },
    gpu:  { x: w / 2 - 195, y: h + 80 },
    ramC: { x: w + 40,      y: -140   },
    ramD: { x: w + 70,      y: 80     },
  };

  gsap.set(cpu,  starts.cpu);
  gsap.set(gpu,  starts.gpu);
  gsap.set(ramC, starts.ramC);
  gsap.set(ramD, starts.ramD);

  componentTL = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.5,
    },
  });

  componentTL
    .to(cpu,  { x: slots.cpu.x,  y: slots.cpu.y,  ease: "none" }, 0)
    .to(gpu,  { x: slots.gpu.x,  y: slots.gpu.y,  ease: "none" }, 0)
    .to(ramC, { x: slots.ramC.x, y: slots.ramC.y, ease: "none" }, 0)
    .to(ramD, { x: slots.ramD.x, y: slots.ramD.y, ease: "none" }, 0);
}

setupComponentAnimation();

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    setupComponentAnimation();
    ScrollTrigger.refresh();
  }, 200);
});
