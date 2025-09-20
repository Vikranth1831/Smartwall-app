import React from "react";

export default function Shipping() {
  return (
    <section className="py-12 flex flex-col items-center min-h-[60vh] px-4 sm:px-6 lg:px-8">
      <img
        src="/shippingpolicy-.png"
        alt="SmartWall Logo"
        className="h-24 sm:h-25 mb-6"
      />
      <div className="bg-white rounded-2xl shadow-lg max-w-3xl w-full mx-auto p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center">
          Shipping Policy - SmartWall Educational
        </h2>

        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
          <div>
            <p>
              All items will be delivered within 7 days from placing ordered.
              <br />
              At SmartWall Education, we ensure that your orders are processed and shipped efficiently.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">
              1. Processing Time
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Orders are typically processed within <span className="font-semibold">Email: uttamedumedia@gmail.com</span> business days.
              </li>
              <li>
                Orders placed on weekends or holidays will be processed on the next business day.
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">
              2. Shipping Methods & Delivery
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>We offer standard and expedited shipping options.</li>
              <li>Estimated delivery time depends on your location and selected shipping method.</li>
              <li>Tracking details will be provided once your order is shipped.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">
              3. Shipping Charges
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Shipping costs vary based on order weight and destination.</li>
              <li>Any additional customs duties or taxes are the buyer’s responsibility.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">
              4. Delayed or Lost Shipments
            </h3>
            <p>
              If your order is delayed or lost, contact our support team at
              <a href="mailto:uttamedumedia@gmail.com" className="text-indigo-600 hover:underline ml-1">
                uttamedumedia@gmail.com
              </a>. We will assist in locating your shipment or provide a replacement if necessary.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">
              5. Returns Due to Shipping Issues
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                If you receive a damaged or incorrect product, notify us within <span className="font-semibold">Email: uttamedumedia@gmail.com</span> days for a resolution.
              </li>
              <li>Return shipping instructions will be provided upon approval.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">
              Contact Us
            </h3>
            <p>
              For any shipping-related inquiries, contact us at
              <a href="mailto:uttamedumedia@gmail.com" className="text-indigo-600 hover:underline ml-1">
                uttamedumedia@gmail.com
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
