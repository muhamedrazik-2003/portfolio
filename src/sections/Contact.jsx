import React from "react";

function Contact() {
  return (
    <section
      id="contact"
      className="w-full max-w-6xl px-6 md:px-20 mt-30 mx-auto space-y-10"
    >
      <h2 className="font-semibold tracking-tight text-3xl md:text-4xl">
        Connect with Me
      </h2>
      <p className="contact-content">
        If you are looking for a Developer or just want to Connect. Feel free to
        reach out i will try my best to get back to you.
      </p>
      <button>
        <a href="mailto:muhamedrazik061@gmail.com">Say Hello</a>
      </button>
      <h5 className="social">
        My social medias are on left. feel free follow 😁
      </h5>
    </section>
  );
}

export default Contact;
