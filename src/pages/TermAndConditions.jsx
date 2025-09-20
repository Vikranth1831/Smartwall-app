import React from "react";

export default function TermAndConditions() {
  return (
    <section className="py-12 flex flex-col items-center min-h-[60vh] px-4 sm:px-6 lg:px-8">
      <img
        src="/termsconditions.png"
        alt="SmartWall Logo"
        className="h-24 sm:h-42 mb-6"
      />
      <div className="bg-white rounded-2xl shadow-lg max-w-3xl w-full mx-auto p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center">
          T&amp;C's SmartWall Educational
        </h2>
        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
          <div>
            <h3 className="font-semibold mb-1 text-base sm:text-lg">
              1. Terms and Conditions
            </h3>
            <p>
              Welcome to SmartWall Education. By using our website and purchasing our products, you agree to the following terms and conditions.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-sm sm:text-base">1. General</h4>
            <p>
              These terms govern your use of SmartWall's website and services. By accessing our website, you accept these terms in full. If you do not agree, please do not use our website.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-sm sm:text-base">2. Products and Orders</h4>
            <ul className="list-disc pl-5 mt-1">
              <li>We strive to provide accurate product descriptions. However, SmartWall does not guarantee that product descriptions or other content are error-free.</li>
              <li>We reserve the right to refuse or cancel any order due to stock issues, errors, or fraudulent activity.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-sm sm:text-base">3. Payment</h4>
            <ul className="list-disc pl-5 mt-1">
              <li>All payments must be made at the time of purchase.</li>
              <li>We accept UPI, Cards.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-sm sm:text-base">4. Intellectual Property</h4>
            <p>
              All content, logos, images, and materials on this website are the property of SmartWall. Unauthorized use of any material is prohibited.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-sm sm:text-base">5. Limitation of Liability</h4>
            <p>
              SmartWall is not responsible for any direct or indirect damages arising from the use of our products or website.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-sm sm:text-base">6. Changes to Terms</h4>
            <p>
              We reserve the right to modify these terms at any time. Any updates will be posted on this page.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-sm sm:text-base">Contact Us</h4>
            <p>
              If you have any questions, contact us at Email:{" "}
              <a href="mailto:uttamedumedia@gmail.com" className="text-indigo-600 hover:underline break-all">
                uttamedumedia@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
