

const tl = gsap.timeline({ defaults: { duration: 1.5, opacity: 0 } });
tl.from("#navbar",{y:-450})
.from("#card1",{x:-400},"-=1")
.from("#card2",{x:400},"-=1")
.from("#pickline",{y:400},"-=1.3")
.from("#heroname",{y:530})
.from("#serumbottle",{y:550})





var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: "#productpage",
    start: "0% 85%",  //first value is top 0% of the productpage  //second value is scrollstart 
    end: "10% 50%",   //first value is top10% of productpage //second value is 50% of 
    scrub: 1,        // 👈 smooth scroll up & down
    // markers: true
  }
});

tl2.to("#serumbottle", {
  top: "200%",
  rotate: -1,   
  scale:0.4,     // ✅ correct
  ease: "none"
});





var tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: "#circle",
    start: "0% 85%",
    end: "bottom top",   // scroll until the next section starts
    scrub: 1,
    // markers: true
  }
});

// Step 1: move bottle inside the circle section smoothly
tl3.to("#bottle5", {
  x: 500,
  y: 400,
  ease: "power2.out",   // smooth easing like “placing the bottle”
  duration: 1           // optional duration for more natural feel
});

// Optional tiny pause to simulate “placing the bottle”
tl3.to("#bottle5", {
  x: 500,
  y: 400,
  ease: "none"
})

.to("#bottle5", {
  x: -200,
  y: 1000,
  ease: "none"
})

.to("#bottle5", {
  y: 1900,
  ease: "none"
});






















