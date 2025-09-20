import React from "react";

export default function Refund() {
  return (
    <section className="py-12 flex flex-col items-center min-h-[60vh] px-4 sm:px-6 lg:px-8">
      <img
        src="/Refund-pana-.png"
        alt="SmartWall Logo"
        className="h-24 sm:h-30 mb-6"
      />
      <div className="bg-white rounded-2xl shadow-lg max-w-3xl w-full mx-auto p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center">
          Refund Policy - SmartWall Educational
        </h2>
        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
          <div>
            <p>
              Thank you for purchasing from SmartWall Education. If you are not entirely satisfied with your purchase, we're here to help.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">Returns</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Return is not acceptable on our items. If item is damaged, share pictures and we will do verification and refund will be credited to the original payment mode within 10 days.
              </li>
              <li>
                <span className="font-semibold">Eligibility:</span> To be eligible for a return, the item must be unused and in the same condition that you received it, including the original packaging.
              </li>
              <li>
                <span className="font-semibold">Time Frame:</span> You have 7 days from the date of receipt to initiate a return. Contact: <a href="mailto:uttamedumedia@gmail.com" className="text-indigo-600 hover:underline break-all">uttamedumedia@gmail.com</a>
              </li>
              <li>
                <span className="font-semibold">Process:</span> To initiate a return, please contact our customer service team at <a href="mailto:uttamedumedia@gmail.com" className="text-indigo-600 hover:underline break-all">uttamedumedia@gmail.com</a> with your order details.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">Refunds</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Once we receive and inspect your returned item, we will notify you of the approval or rejection of your refund.</li>
              <li>If approved, the refund will be processed to your original payment method within 7 business days.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">Exchanges</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>We only replace items if they are defective or damaged. If you need to exchange an item for the same product, contact us at <a href="mailto:uttamedumedia@gmail.com" className="text-indigo-600 hover:underline break-all">uttamedumedia@gmail.com</a>.</li>
              <li>Exchange is not acceptable until a wrong item is delivered. Within 7 days, you can return and place a new order and it will be delivered within 10 days.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">Shipping Returns</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>You will be responsible for paying your own shipping costs for returning your item. Shipping costs are non-refundable.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">Refund Time</h3>
            <p>
              In case any refunds are initiated, they will be credited to the original payment mode within 7 working days.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">Contact Us</h3>
            <p>
              If you have any questions about our refund policy, contact us at{" "}
              <a href="mailto:uttamedumedia@gmail.com" className="text-indigo-600 hover:underline break-all">uttamedumedia@gmail.com</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
