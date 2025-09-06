var t1 = gsap.timeline();

t1.from("#nav h3",{
    y:-10,
    opacity:0,
    duration:0.4,
    stagger:0.3
})
t1.from("#main h1",{
    x:-500,
    opacity:0,
    duration:0.8,
    stagger:0.3
})
t1.from("img",{
    x:100,
    opacity:0,
    rotate:45,
    duration:0.8,
    stagger:0.7
})