const Footer = () => {
  return (
    <div className="mt-16">
      <footer className="footer flex flex-col footer-center bg-neutral pt-8">
        <div className="px-4">
          <h2 className=" font-bold text-2xl">Gadget Heaven</h2>
          <p>Leading the way in cutting-edge technology and innovation.</p>
        </div>
        <div className="flex w-5/6 flex-col -my-8">
          <div className="divider"></div>
        </div>
        <footer className="footer bg-neutral text-neutral-content p-6">
          <nav className=" mx-auto">
            <h6 className="footer-title">Services</h6>
            <a className="link link-hover">Product Support</a>
            <a className="link link-hover">Order Tracking</a>
            <a className="link link-hover">Shipping & Delivery</a>
            <a className="link link-hover">Returns</a>
          </nav>
          <nav className=" mx-auto">
            <h6 className="footer-title">Company</h6>
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Careers</a>
            <a className="link link-hover">Contact</a>
          </nav>
          <nav className=" mx-auto">
            <h6 className="footer-title">Legal</h6>
            <a className="link link-hover">Terms of services</a>
            <a className="link link-hover">Privacy policy</a>
            <a className="link link-hover">Cookie Policy</a>
          </nav>
        </footer>
      </footer>
    </div>
  );
};

export default Footer;
