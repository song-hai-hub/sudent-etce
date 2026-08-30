<template>
  <div class="contact-page">

    <!-- Hero -->
    <section class="contact-hero">
      <h1 class="contact-title">Get in <span>Touch</span></h1>
      <p class="contact-subtitle">
        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
      </p>
    </section>

    <div class="contact-container">

      <!-- Info cards -->
      <section class="contact-info">
        <div class="info-card" v-for="item in infoCards" :key="item.title">
          <div class="info-icon">{{ item.icon }}</div>
          <h3 class="info-title">{{ item.title }}</h3>
          <p class="info-text">{{ item.text }}</p>
        </div>
      </section>

      <!-- Form + side -->
      <section class="contact-grid">
        <form class="contact-form" @submit.prevent="submitForm">
          <h2 class="form-title">Send a Message</h2>

          <div class="form-row">
            <div class="form-group">
              <label for="name">Name</label>
              <input id="name" v-model="form.name" type="text" placeholder="Your name" />
            </div>
            <div class="form-group">
              <label for="email">Email</label>
              <input id="email" v-model="form.email" type="email" placeholder="you@example.com" />
            </div>
          </div>

          <div class="form-group">
            <label for="subject">Subject</label>
            <input id="subject" v-model="form.subject" type="text" placeholder="How can we help?" />
          </div>

          <div class="form-group">
            <label for="message">Message</label>
            <textarea
              id="message"
              v-model="form.message"
              rows="5"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          <button type="submit" class="submit-btn">Send Message</button>
        </form>

        <aside class="contact-side">
          <h3 class="side-title">Contact Information</h3>
          <ul class="side-list">
            <li>📧 <span>hello@shophub.com</span></li>
            <li>📞 <span>+1 (555) 123-4567</span></li>
            <li>📍 <span>123 Market St, San Francisco, CA</span></li>
            <li>🕘 <span>Mon - Fri · 9:00 AM - 6:00 PM</span></li>
          </ul>
          <div class="socials">
            <span class="social">f</span>
            <span class="social">in</span>
            <span class="social">X</span>
            <span class="social">ig</span>
          </div>
        </aside>
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";

const infoCards = [
  { icon: "✉️", title: "Email Us", text: "hello@shophub.com\nsupport@shophub.com" },
  { icon: "📞", title: "Call Us", text: "+1 (555) 123-4567\n+1 (555) 987-6543" },
  { icon: "📍", title: "Visit Us", text: "123 Market Street\nSan Francisco, CA 94103" },
  { icon: "🎧", title: "Support", text: "Round-the-clock\n24/7 customer care" },
];

const form = reactive({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const submitted = ref(false);

function submitForm() {
  submitted.value = true;
  form.name = "";
  form.email = "";
  form.subject = "";
  form.message = "";
  setTimeout(() => (submitted.value = false), 4000);
}
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #eef2ff 0%, #ffffff 100%);
}

/* Hero */
.contact-hero {
  text-align: center;
  padding: 80px 24px 48px;
}

.contact-title {
  font-size: 44px;
  font-weight: 800;
  color: #111827;
  margin: 0 0 16px;
}

.contact-title span {
  color: #6366f1;
}

.contact-subtitle {
  max-width: 560px;
  margin: 0 auto;
  color: #6b7280;
  font-size: 17px;
  line-height: 1.6;
}

.contact-container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px 80px;
}

/* Info cards */
.contact-info {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 56px;
}

.info-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 28px 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.08);
  border: 1px solid #eef0ff;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.info-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(99, 102, 241, 0.18);
}

.info-icon {
  font-size: 34px;
  margin-bottom: 14px;
}

.info-title {
  font-size: 17px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px;
}

.info-text {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  white-space: pre-line;
  margin: 0;
}

/* Grid */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 32px;
}

/* Form */
.contact-form {
  background: #ffffff;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
}

.form-title {
  font-size: 26px;
  font-weight: 800;
  color: #111827;
  margin: 0 0 24px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 15px;
  font-family: inherit;
  color: #111827;
  background: #f9fafb;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
  background: #ffffff;
}

.form-group textarea {
  resize: vertical;
}

.submit-btn {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.submit-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

/* Side */
.contact-side {
  background: linear-gradient(160deg, #6366f1, #8b5cf6);
  border-radius: 20px;
  padding: 36px 30px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
}

.side-title {
  font-size: 22px;
  font-weight: 800;
  margin: 0 0 20px;
}

.side-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.side-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
}

.socials {
  display: flex;
  gap: 12px;
}

.social {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}

.social:hover {
  background: rgba(255, 255, 255, 0.4);
}

/* Responsive */
@media (max-width: 900px) {
  .contact-info {
    grid-template-columns: repeat(2, 1fr);
  }
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .contact-info {
    grid-template-columns: 1fr;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
  .contact-form {
    padding: 24px;
  }
}
</style>
