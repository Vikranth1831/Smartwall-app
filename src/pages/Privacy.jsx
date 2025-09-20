import React from "react";

export default function PrivacyPolicy() {
  return (
    <section className="py-12 flex flex-col items-center min-h-[60vh] px-4 sm:px-6 lg:px-8">
      <img
        src="/Privacypolicyimage-.png"
        alt="SmartWall Logo"
        className="h-24 sm:h-40 mb-6"
      />
      <div className="bg-white rounded-2xl shadow-lg max-w-3xl w-full mx-auto p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center">
          Privacy Policy
        </h2>
        <p className="mb-4 text-gray-700 text-sm sm:text-base">
          At SmartWall Education, we value your privacy and are committed to
          protecting your personal information.
        </p>

        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-2">Information Collection</h3>
            <ul className="list-disc pl-5">
              <li>
                <span className="font-semibold">Personal Information:</span> We
                collect personal information such as your name, email address,
                phone number, and shipping address when you place an order or
                contact us.
              </li>
              <li>
                <span className="font-semibold">Usage Data:</span> We may collect
                information about how you access and use our website, including
                your IP address, browser type, and pages visited.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-2">Use of Information</h3>
            <ul className="list-disc pl-5">
              <li>To process and fulfill your orders.</li>
              <li>To communicate with you regarding your orders or inquiries.</li>
              <li>To improve our products and services.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-2">Information Sharing</h3>
            <ul className="list-disc pl-5">
              <li>
                We do not sell, trade, or rent your personal information to third
                parties.
              </li>
              <li>
                We may share information with service providers who assist in our
                business operations, such as payment processors and shipping
                companies.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-2">Data Security</h3>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information from unauthorized access, use,
              or disclosure.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-2">Your Rights</h3>
            <p>
              You have the right to access, correct, or delete your personal
              information. To exercise these rights, contact us at{" "}
              <a
                href="mailto:uttamedumedia@gmail.com"
                className="text-indigo-600 hover:underline break-all"
              >
                uttamedumedia@gmail.com
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-2">Changes to This Policy</h3>
            <p>
              We may update our privacy policy periodically. Any changes will be
              posted on this page with an updated effective date.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-2">Contact Us</h3>
            <p>
              For questions about this privacy policy, contact us at{" "}
              <a
                href="mailto:uttamedumedia@gmail.com"
                className="text-indigo-600 hover:underline break-all"
              >
                uttamedumedia@gmail.com
              </a>
              
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
