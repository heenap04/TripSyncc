import React from "react";

const plans = [
  {
    title: "Basic",
    price: "$200",
    monthly: "monthly",
    clientRate: "$8/client",
    clients: "6–25 clients",
    features: ["Access to Carl Richards", "Email support"],
    button: "Select",
    highlight: false,
  },
  {
    title: "Advanced",
    price: "$630",
    monthly: "monthly",
    clientRate: "$6/client",
    clients: "26–105 clients",
    features: [
      "Access to Carl Richards",
      "Email support or live chat support",
    ],
    button: "Select",
    highlight: false,
  },
  {
    title: "Premium",
    price: "$820",
    monthly: "monthly",
    clientRate: "$4/client",
    clients: "106–205 clients",
    features: [
      "Access to Carl Richards",
      "Email support or live chat support",
      "Above total user limit",
    ],
    button: "Select",
    highlight: true,
  },
  {
    title: "Enterprise",
    price: "Custom Pricing",
    monthly: "",
    clientRate: "Unlimited number of clients",
    clients: "",
    features: [
      "Access to Carl Richards",
      "Email support or live chat support",
      "Above total user limit",
    ],
    button: "Contact Us",
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col items-center justify-center px-4 py-16 relative">
      {/* Background Curve - optional */}
      <div className="absolute inset-0 bg-[#3c345b] z-0">
        <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,224L60,229.3C120,235,240,245,360,218.7C480,192,600,128,720,117.3C840,107,960,149,1080,176C1200,203,1320,213,1380,218.7L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl w-full bg-white rounded-2xl shadow-xl p-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl border p-6 shadow-md ${
                plan.highlight
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200"
              }`}
            >
              {plan.highlight && (
                <div className="text-center mb-2">
                  <span className="inline-block bg-green-500 text-white text-xs px-3 py-1 rounded-full uppercase tracking-wide font-bold">
                    Most Picked
                  </span>
                </div>
              )}

              <h3 className="text-xl font-bold text-center text-gray-800">
                {plan.title}
              </h3>
              <p className="text-center text-3xl font-extrabold mt-2 text-gray-900">
                {plan.price}
              </p>
              {plan.monthly && (
                <p className="text-sm text-center text-gray-500">
                  {plan.monthly}
                </p>
              )}

              <p className="text-center text-sm mt-3 font-semibold text-indigo-600">
                {plan.clientRate}
              </p>
              {plan.clients && (
                <p className="text-center text-sm text-gray-600">
                  {plan.clients}
                </p>
              )}

              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span> {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 text-center">
                <button
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    plan.highlight
                      ? "bg-green-500 text-white hover:bg-green-600"
                      : "bg-purple-600 text-white hover:bg-purple-700"
                  }`}
                >
                  {plan.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
