
"use client";

import { useEffect } from "react";

const PHONE = "919XXXXXXXXX"; // Yahan institute ka WhatsApp number daalo

export default function Home() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const formatAmount = (n: number) =>
      "Rs " + n.toLocaleString("en-IN");

    // Tally voucher amount animation
    const amounts = document.querySelectorAll<HTMLElement>(".amt");

    amounts.forEach((el) => {
      const target = Number(el.dataset.n);
      const duration = reduceMotion ? 0 : 1400;
      const start = performance.now();

      function tick(now: number) {
        const progress = duration
          ? Math.min((now - start) / duration, 1)
          : 1;

        el.textContent = formatAmount(Math.round(target * progress));

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else if (el.parentElement?.classList.contains("cr")) {
          const balance = document.getElementById("bal");
          if (balance) {
            balance.textContent = "Dr = Cr. The entry is balanced!";
            balance.classList.add("ok");
          }
        }
      }

      requestAnimationFrame(tick);
    });

    // Hero particle dot spring effect
    const hero = document.querySelector<HTMLElement>(".hero.big");
    const canvas = document.getElementById(
      "hero-dots"
    ) as HTMLCanvasElement | null;

    if (hero && canvas) {
      const ctx = canvas.getContext("2d");

      if (ctx) {
        let dots: {
          originX: number;
          originY: number;
          x: number;
          y: number;
          vx: number;
          vy: number;
        }[] = [];

        let width = 0;
        let height = 0;
        let dpr = 1;
        let animationFrame = 0;

        const spacing = 24;
        const mouseRadius = 115;
        const spring = 0.055;
        const friction = 0.82;
        const pushStrength = 12;

        const mouse = {
          x: -1000,
          y: -1000,
          active: false,
        };

        function createDots() {
          dots = [];

          for (let y = spacing / 2; y < height; y += spacing) {
            for (let x = spacing / 2; x < width; x += spacing) {
              dots.push({
                originX: x,
                originY: y,
                x,
                y,
                vx: 0,
                vy: 0,
              });
            }
          }
        }

        function resizeCanvas() {
          const rect = hero!.getBoundingClientRect();

          width = rect.width;
          height = rect.height;
          dpr = Math.min(window.devicePixelRatio || 1, 2);

          canvas!.width = width * dpr;
          canvas!.height = height * dpr;

          ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

          createDots();
        }

        function animate() {
          ctx!.clearRect(0, 0, width, height);

          dots.forEach((dot) => {
            if (mouse.active) {
              const dx = dot.x - mouse.x;
              const dy = dot.y - mouse.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < mouseRadius && distance > 0) {
                const force =
                  (1 - distance / mouseRadius) * pushStrength;

                dot.vx += (dx / distance) * force;
                dot.vy += (dy / distance) * force;
              }
            }

            dot.vx += (dot.originX - dot.x) * spring;
            dot.vy += (dot.originY - dot.y) * spring;

            dot.vx *= friction;
            dot.vy *= friction;

            dot.x += dot.vx;
            dot.y += dot.vy;

            ctx!.beginPath();
            ctx!.arc(dot.x, dot.y, 1.35, 0, Math.PI * 2);
            ctx!.fillStyle = "rgba(125, 210, 255, 0.38)";
            ctx!.fill();
          });

          animationFrame = requestAnimationFrame(animate);
        }

        function onPointerMove(event: PointerEvent) {
          const rect = hero!.getBoundingClientRect();

          mouse.x = event.clientX - rect.left;
          mouse.y = event.clientY - rect.top;
          mouse.active = true;
        }

        function onPointerLeave() {
          mouse.active = false;
        }

        resizeCanvas();

        hero.addEventListener("pointermove", onPointerMove);
        hero.addEventListener("pointerleave", onPointerLeave);
        window.addEventListener("resize", resizeCanvas);

        if (!reduceMotion) {
          animate();
        }

        // Cleanup: React page change hone par animation band
        return () => {
          cancelAnimationFrame(animationFrame);
          hero.removeEventListener("pointermove", onPointerMove);
          hero.removeEventListener("pointerleave", onPointerLeave);
          window.removeEventListener("resize", resizeCanvas);
        };
      }
    }
  }, []);

  function handleEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = form.get("name");
    const phone = form.get("phone");
    const course = form.get("course");
    const duration = form.get("dur");

    const message = `Hello, my name is ${name}. I would like to know more about the ${course} course (${duration}). My number: ${phone}`;

    window.open(
      "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message),
      "_blank"
    );
  }

  return (
    <main id="top">
      <section className="hero big">
        <canvas id="hero-dots" aria-hidden="true" />

        <div className="hero-text">
          <p className="tag">
            Classroom computer institute in Bhankrota, Jaipur
          </p>

          <h1>Learn Tally. Run your accounts with confidence.</h1>

          <p className="lead">
            From Tally Prime and GST to Excel, typing and web development.
            Hands-on classroom training, taught in Hindi and English,
            in 3 and 6 month courses.
          </p>

          <div className="cta">
            <a className="btn lg" href="/contact#enquiry">
              Book a Free Demo Class
            </a>

            <a className="btn lg ghost" href="/courses">
              View All Courses
            </a>
          </div>

          <ul className="ticks">
            <li>Offline classroom</li>
            <li>Practical training</li>
            <li>Small batches</li>
          </ul>
        </div>

        <div className="voucher" aria-label="Tally voucher example">
          <div className="v-head">
            <b>Payment Voucher</b>
            <span>No. 101</span>
          </div>

          <div className="v-row">
            <span>Dr Rent A/c</span>
            <span className="amt" data-n="15000">0</span>
          </div>

          <div className="v-row">
            <span>Dr GST Input A/c</span>
            <span className="amt" data-n="2700">0</span>
          </div>

          <div className="v-row cr">
            <span>Cr Cash A/c</span>
            <span className="amt" data-n="17700">0</span>
          </div>

          <div className="v-foot" id="bal">
            Matching the entry...
          </div>
        </div>
      </section>

      <section className="band">
        <div><b>3 &amp; 6</b><span>month courses</span></div>
        <div><b>11+</b><span>courses to choose from</span></div>
        <div><b>Hindi + English</b><span>taught in both languages</span></div>
        <div><b>Small</b><span>batches, personal attention</span></div>
      </section>

      <section id="courses" className="sec">
        <h2>Our Courses</h2>
        <p className="sub">
          Pick a category to see what is taught. For fees, visit the institute
          or call/WhatsApp us.
        </p>

        <div className="groups">
          <article className="grp">
            <h3>Tally &amp; Accounting</h3>
            <p>Real accounting skills for any shop, office or CA firm.</p>
            <ul>
              <li>Tally Prime (Basic)</li>
              <li>Tally with GST</li>
              <li>Advanced Tally</li>
              <li>Advanced Excel</li>
            </ul>
            <p className="dur">3 months / 6 months</p>
            <a className="more" href="/tally-courses">View details</a>
          </article>

          <article className="grp">
            <h3>Computer Basics</h3>
            <p>Start from zero and learn to use a computer with confidence.</p>
            <ul>
              <li>RS-CIT</li>
              <li>Basic Computer</li>
              <li>Hindi Typing</li>
              <li>English Typing</li>
            </ul>
            <p className="dur">3 months / 6 months</p>
            <a className="more" href="/computer-courses">View details</a>
          </article>

          <article className="grp">
            <h3>IT &amp; Web Skills</h3>
            <p>Modern skills for jobs, freelancing or your own business.</p>
            <ul>
              <li>Digital Marketing</li>
              <li>Web Designing</li>
              <li>Web Development</li>
              <li>HTML, CSS &amp; JavaScript</li>
            </ul>
            <p className="dur">3 months / 6 months</p>
            <a className="more" href="/it-courses">View details</a>
          </article>
        </div>
      </section>

      <section className="sec alt">
        <h2>Who Can Join</h2>
        <p className="sub">
          Our courses are built for people at different stages of life.
        </p>

        <div className="why four">
          <div>
            <h3>Students</h3>
            <p>Add a skill alongside school or college and get ahead in exams and interviews.</p>
          </div>
          <div>
            <h3>Job seekers</h3>
            <p>Learn Tally, Excel or typing to qualify for office and accounts roles.</p>
          </div>
          <div>
            <h3>Shop owners</h3>
            <p>Keep your own books, GST and stock without depending on others.</p>
          </div>
          <div>
            <h3>Freelancers</h3>
            <p>Learn web design, development or digital marketing and take on clients.</p>
          </div>
        </div>
      </section>

      <section className="sec split">
        <div>
          <h2>Why Learn With Us</h2>
          <p className="sub">
            We keep it simple: explain clearly, practise on real computers,
            repeat until it clicks.
          </p>
          <a className="btn" href="/about">About the institute</a>
        </div>

        <div className="why two">
          <div>
            <h3>Practical first</h3>
            <p>Every topic is done on a computer, not just from notes.</p>
          </div>
          <div>
            <h3>Clear language</h3>
            <p>Taught in Hindi and English so nobody is left behind.</p>
          </div>
          <div>
            <h3>Job-ready skills</h3>
            <p>Skills you can use right away in a shop, an office or as a freelancer.</p>
          </div>
          <div>
            <h3>Close to home</h3>
            <p>Classes right in Bhankrota, so you save travel time.</p>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="cols">
          <div>
            <h2>What You Will Learn in Tally</h2>
            <p className="sub">
              Our most popular course, taught step by step with practice entries.
            </p>
            <a className="btn" href="/tally-courses">See Tally courses</a>
          </div>

          <ul className="check light">
            <li>Creating a company and ledgers</li>
            <li>Sales, purchase, payment and receipt vouchers</li>
            <li>Inventory and stock management</li>
            <li>GST entries and reports</li>
            <li>Bank reconciliation</li>
            <li>TDS and payroll basics</li>
            <li>Balance sheet and profit and loss</li>
            <li>Data backup and security</li>
          </ul>
        </div>
      </section>

      <section className="sec" id="admission">
        <h2>How to Get Admission</h2>
        <p className="sub">Three simple steps. No long forms.</p>

        <ol className="steps">
          <li>
            <b>Send an enquiry</b>
            <span>Fill in the form or call/WhatsApp us.</span>
          </li>
          <li>
            <b>Visit the institute</b>
            <span>See the classroom and get details on courses, batch timings and fees.</span>
          </li>
          <li>
            <b>Join a batch</b>
            <span>Pick the batch that suits you and start classes.</span>
          </li>
        </ol>
      </section>

      <section className="sec alt">
        <h2>Common Questions</h2>

        <div className="faq">
          <details>
            <summary>What are the course durations?</summary>
            <p>Our courses run for 3 months or 6 months, depending on the course and your goal.</p>
          </details>

          <details>
            <summary>What are the fees?</summary>
            <p>Fees are shared when you visit the institute. Call or WhatsApp us to plan a visit.</p>
          </details>

          <details>
            <summary>Do I need computer knowledge before joining?</summary>
            <p>No. Courses like Basic Computer and RS-CIT start from the basics.</p>
          </details>
        </div>

        <a className="more" href="/faq">See all questions</a>
      </section>

      <section className="sec" id="enquiry">
        <h2>Enquiry Form</h2>
        <p className="sub">
          Submit the form and your message opens in WhatsApp.
        </p>

        <form className="form" onSubmit={handleEnquiry}>
          <label>
            Your name
            <input name="name" required autoComplete="name" />
          </label>

          <label>
            Mobile number
            <input
              name="phone"
              type="tel"
              required
              pattern="[0-9]{10}"
              maxLength={10}
              autoComplete="tel"
            />
          </label>

          <label>
            Course
            <select name="course">
              <option>Tally Prime</option>
              <option>Tally with GST</option>
              <option>Advanced Tally</option>
              <option>Advanced Excel</option>
              <option>RS-CIT</option>
              <option>Basic Computer</option>
              <option>Hindi / English Typing</option>
              <option>Digital Marketing</option>
              <option>Web Designing</option>
              <option>Web Development</option>
              <option>HTML, CSS &amp; JS</option>
            </select>
          </label>

          <label>
            Duration
            <select name="dur">
              <option>3 months</option>
              <option>6 months</option>
            </select>
          </label>

          <button className="btn lg" type="submit">
            Send on WhatsApp
          </button>
        </form>
      </section>
    </main>
  );
}
