const Contact = () => {
  return (
    <div className="container mx-auto px-6 py-12 text-center">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">Contact Me</h1>

      <p className="text-lg text-gray-700 mb-6">
        Have any questions, feedback, or just want to connect?  
        Feel free to reach out!
      </p>

      <div className="space-y-4">
        <p className="text-gray-700">
          📧 <span className="font-semibold">gowthamv@example.com</span>
        </p>
        <p className="text-gray-700">
          📱 <span className="font-semibold">+91 98765 43210</span>
        </p>
        <p className="text-gray-700">
          🌐 <a href="https://www.linkedin.com/in/gowthamv" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
            LinkedIn Profile
          </a>
        </p>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        Built with ❤️ by Gowtham V
      </p>
    </div>
  );
};

export default Contact;
