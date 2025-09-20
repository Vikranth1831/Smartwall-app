import React from "react";

export default function Contact() {
  return (
    <section className="py-12 flex flex-col items-center min-h-[60vh] px-4 sm:px-6 lg:px-8">
      <img src="/image.png" alt="SmartWall Logo" className="h-24 sm:h-30 mb-5" />
      <div className="bg-white rounded-2xl shadow-lg max-w-3xl w-full mx-auto p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center">
          Contact SmartWall Educational
        </h2>
        <div className="space-y-4 text-gray-700 text-sm sm:text-base">
          <p>
            We’d love to hear from you! Whether you have questions, need a demo, or want to bring SmartWall to your school, our team is here to help. Reach out via phone or email, and we’ll assist you as soon as possible.
          </p>
          <div>
            <span className="font-semibold">Email Us:&nbsp;</span>
            <a
              href="mailto:support@smartwall.in"
              className="text-indigo-600 hover:underline break-all"
            >
              support@smartwall.in
            </a>
          </div>
          <div>
            <span className="font-semibold">Working Hours:&nbsp;</span>
            Mon-Fri, 9AM - 5PM
          </div>
        </div>
      </div>
    </section>
  );
}
