# Components

## Text Component

### Scroll Text 1

**HTML**
```html
<div class="center">
  <div class="text">
    <span>c</span>
    <span>s</span>
    <span>s</span>
  </div>

  <div class="text">
    <span>j</span>
    <span>a</span>
    <span>v</span>
    <span>a</span>
    <span>s</span>
    <span>c</span>
    <span>r</span>
    <span>i</span>
    <span>p</span>
    <span>t</span>
  </div>

  <div class="text">
    <span>h</span>
    <span>t</span>
    <span>m</span>
    <span>l</span>
  </div>

</div>
```

**CSS**
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: calc(16px + 1vw);
}

body {
  height: 200vh;
  font-family: "Anton", serif;
  background: #fff;
}

.center {
  display: flex;
  flex-direction: column;
  align-content: center;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap;
  height: 100vh;
  width: 100%;
  position: fixed;
}

.text + .text {
  margin-top: 0.5rem;
}
.text span {
  text-transform: uppercase;
  font-size: 1.2rem;
  letter-spacing: 0.6rem;
  display: inline-block;
}

.text span {
  opacity: 0;
}
```

**JS**
```javascript

ScrollMoo({
  ".text span": (i) => ({
    triggerStartElement: "body",
    triggerEndElement: "body",
    triggerStart: (50 / 17) * i,
    triggerEnd: -50,
    keyframes: {
      opacity: {
        100: 1
      },
      transform: {
        translateY: {
          0: Math.random() < 0.5 ? "100%" : "-100%",
          100: "0%"
        }
      }
    }
  })
});
```

## Box Style

### Box Column 1

**HTML**
```html
<div class="wrapper">
	<section class="section">
		<h2 class="section-title">
			3 Simple Steps to Start Your Day Productively
		</h2>
		<p class="section-desc">
			Boost your focus and energy from the moment you wake up with these
			easy daily habits.
		</p>
		<div class="swiper steps">
			<div class="swiper-wrapper">
				<div class="swiper-slide">
					<article class="card-wrapper">
						<div class="card-circle">1</div>
						<div class="card">
							<h3 class="card-title">Plan Ahead</h3>
							<p class="card-desc">
								Write down 3 key tasks you want to accomplish today before
								checking your phone.
							</p>
							<figure class="card-figure">
								<img class="card-img" src="https://arman-borkhani.github.io/codepen-cpc-css-shape/assets/plan.jpg" alt="" />
							</figure>
						</div>
					</article>
				</div>
				<div class="swiper-slide">
					<article class="card-wrapper">
						<div class="card-circle">2</div>
						<div class="card">
							<h3 class="card-title">Get Moving</h3>
							<p class="card-desc">
								Do a short workout, stretch, or walk to activate your energy
								and improve your focus.
							</p>
							<figure class="card-figure">
								<img class="card-img" src="https://arman-borkhani.github.io/codepen-cpc-css-shape/assets/moving.jpg" alt="" />
							</figure>
						</div>
					</article>
				</div>
				<div class="swiper-slide">
					<article class="card-wrapper">
						<div class="card-circle">3</div>
						<div class="card">
							<h3 class="card-title">Find Calm</h3>
							<p class="card-desc">
								Spend a few quiet minutes meditating, journaling, or just
								breathing mindfully before diving into work.
							</p>
							<figure class="card-figure">
								<img class="card-img" src="https://arman-borkhani.github.io/codepen-cpc-css-shape/assets/calm.jpg" alt="" />
							</figure>
						</div>
					</article>
				</div>
			</div>
			<div class="swiper-pagination"></div>
		</div>
	</section>
</div>

<div class="no-support">
	<h2>Your browser doesn't support the `shape()` function yet.</h2>
	To see the live examples, please switch to a supporting browser.
</div>
```

**CSS**
```css
*,
*::before,
*::after {
	box-sizing: border-box;
}

body {
	font-family: "Inter", sans-serif;
	background-color: #f5f5f5;
	color: #1a1a1a;
}

.wrapper {
	display: flex;
	justify-content: center;
	align-items: center;
	min-height: 100vh;
}

.section {
	width: 100%;
	max-width: 940px;
	padding: 40px 16px;
	text-align: center;
}

.section-title {
	font-size: 1.8rem;
	line-height: 1.2;
	font-weight: 700;
	margin-bottom: 8px;
}

.section-desc {
	color: #555;
	font-size: 1rem;
	line-height: 1.5;
	margin-bottom: 40px;
}

.card-wrapper {
	position: relative;
}

.card {
	--r: 30px; /* radius */
	--s: 40px; /* inner curve size */
	background-color: #fff;
	padding: 24px;
	width: 100%;
	text-align: left;
	border-radius: 30px;
	clip-path: shape(
		from 0 0,
		hline to calc(100% - var(--s) - 2 * var(--r)),
		arc by var(--r) var(--r) of var(--r) cw,
		arc by var(--s) var(--s) of var(--s),
		arc by var(--r) var(--r) of var(--r) cw,
		vline to 100%,
		hline to 0
	);
}

.card-circle {
	width: 60px;
	height: 60px;
	background-color: #fff;
	position: absolute;
	top: 0;
	right: 0;
	border-radius: 50%;
	font-size: 1.5rem;
	display: flex;
	justify-content: center;
	align-items: center;
	font-weight: 700;
}

.card-title {
	font-size: 1.2rem;
	font-weight: 700;
	margin-bottom: 10px;
	padding-right: 70px;
}

.card-desc {
	font-size: 0.875rem;
	line-height: 1.5;
	color: #666;
	margin-bottom: 12px;
	padding-right: 65px;
}

.card-figure {
	height: 200px;
	background-color: #eee;
	border-radius: 20px;
	position: relative;
	overflow: hidden;
}

.card-img {
	height: 100%;
	position: absolute;
	width: 100%;
	inset: 0;
	object-fit: cover;
}

.swiper-pagination {
	position: static;
	margin-top: 24px;
}

.no-support {
	position: fixed;
	inset: 0;
	background-color: #000d;
	display: grid;
	place-items: center;
	align-content: center;
	gap: 1em;
	z-index: 10;
	color: #fff;
	text-align: center;
	padding: 1rem;
}

@supports (clip-path: shape(from 0 0, move to 0 0)) {
	.no-support {
		display: none;
	}
}
```

**JS**
```javascript
let swiper = new Swiper(".steps", {
	slidesPerView: 1,
	spaceBetween: 20,
	autoHeight: true,
	pagination: {
		el: ".swiper-pagination",
		clickable: true
	},
	breakpoints: {
		768: {
			slidesPerView: 2
		},
		1024: {
			slidesPerView: 3
		}
	}
});
```
