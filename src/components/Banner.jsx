import "/src/styles/Banner.css";
import Logo from "./Logo";
import { useState } from "react";
import Time from "./Time";
import Cart from "./Cart";
import SearchLine from "./SearchLine";
import AuthButton from "./AuthButton";
import { Search } from "./Search";

const Banner = () => {
	return (
		<div className="banner banner-between">
			<Logo />
			{/* <SearchLine /> */}
			{/* <Cart /> */}
			{/* <Time /> */}
			<AuthButton />
		</div>
	);
};

export default Banner;

// now.toLocaleTimeString()
