export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-xl mb-4">StyleHub</h3>
          <p className="text-gray-400">Premium clothing for the modern lifestyle</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Shop</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">Men</a></li>
            <li><a href="#" className="hover:text-white">Women</a></li>
            <li><a href="#" className="hover:text-white">Kids</a></li>
            <li><a href="#" className="hover:text-white">Sale</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Help</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">Customer Service</a></li>
            <li><a href="#" className="hover:text-white">Shipping Info</a></li>
            <li><a href="#" className="hover:text-white">Returns</a></li>
            <li><a href="#" className="hover:text-white">Size Guide</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Newsletter</h4>
          <p className="text-gray-400 mb-4">Subscribe for exclusive offers</p>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-white"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
        <p>&copy; 2024 StyleHub. All rights reserved.</p>
      </div>
    </footer>
  )
}
