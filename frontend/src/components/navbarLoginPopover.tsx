import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function AccountPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="px-2 hover:border hover:border-white rounded leading-tight -space-y-1">
          <span className="block text-xs">Hello, Sign in</span>
          <span className="block text-sm font-bold">Account & Lists</span>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-auto flex p-0">
          {/* Left Column: Your Lists */}
          <div className="w-1/2 border-r border-gray-200 p-4">
            <div className="mb-3">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Your Lists
              </h3>
              <ul className="">
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600 font-semibold"
                  >
                    Shopping List
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Create a Wish List
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Wish from Any Website
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Baby Wishlist
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Discover Your Style
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Explore Showroom
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {/* Right Column: Your Account */}
          <div className="w-1/2 p-4">
            <div className="mb-3">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Your Account
              </h3>
              <ul className="">
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600 font-semibold"
                  >
                    Switch Accounts
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600 font-semibold"
                  >
                    Sign Out
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Account
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Orders
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Wish List
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Keep shopping for
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Recommendations
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Recalls and Product Safety Alerts
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Prime Membership
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Prime Video
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Subscribe & Save Items
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Memberships & Subscriptions
                  </a>
                </li>
                <li>
                  <a
                    href="/seller"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Your Seller Account
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Content Library
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Devices
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-xs text-gray-800 hover:underline hover:text-orange-600"
                  >
                    Register for a free Business Account
                  </a>
                </li>
              </ul>
            </div>
          </div>
      </PopoverContent>
    </Popover>
  );
}
