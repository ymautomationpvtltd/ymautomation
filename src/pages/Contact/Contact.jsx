import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import SEO from "../../components/common/SEO";
// Icons
import {
	FaPhoneAlt,
	FaEnvelope,
	FaMapMarkerAlt,
	FaFacebookSquare,
	FaLinkedin,
} from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import {
	FiUser,
	FiMail,
	FiEdit2,
	FiMessageCircle,
	FiCalendar,
	FiClock,
} from "react-icons/fi";
import { IoSend } from "react-icons/io5";
// Images
import YmLogo from "../../assets/ym-logo.png";
// Css
import "./Contact.css";

const CONTACT_EMAIL = "ym@ymautomation.com";
const MAP_EMBED_URL =
	"https://www.google.com/maps?q=YM+Automation+Private+Limited,+Sengalipalayam,+Coimbatore&z=15&output=embed";
const MAP_LINK_URL =
	"https://www.google.com/maps/search/?api=1&query=YM+Automation+Private+Limited,+Sengalipalayam,+Coimbatore";

const EMPTY_FORM = {
	name: "",
	email: "",
	date: "",
	time: "",
	message: "",
};

const Contact = () => {
	const [mode, setMode] = useState("talk"); // "talk" | "appointment"
	const [formData, setFormData] = useState(EMPTY_FORM);
	const [submitted, setSubmitted] = useState(false);

	const updateField = (field) => (e) =>
		setFormData({ ...formData, [field]: e.target.value });

	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(true);

		const isAppointment = mode === "appointment";
		const subject =
			isAppointment ?
				"Appointment Request - YM Automation"
			:	"New Website Inquiry - YM Automation";

		const lines = [`Name: ${formData.name}`, `Email: ${formData.email}`];
		if (isAppointment) {
			lines.push(`Preferred Date: ${formData.date}`);
			lines.push(`Preferred Time: ${formData.time}`);
		}
		lines.push("", "Message:", formData.message);

		window.location.href =
			`mailto:${CONTACT_EMAIL}` +
			`?subject=${encodeURIComponent(subject)}` +
			`&body=${encodeURIComponent(lines.join("\n"))}`;

		setTimeout(() => setSubmitted(false), 4000);
	};

	return (
		<motion.div
			className="contact-page"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
		>
			<SEO
				title="Contact Us | YM Automation Pvt Ltd - Coimbatore Industrial Automation"
				description="Get in touch with YM Automation Private Limited in Coimbatore. Contact our engineering team for Special Purpose Machine inquiries, PLC control panels, and IIoT factory solutions. Phone: +91 94890 23450, Email: ym@ymautomation.com."
				keywords="Contact YM Automation, Industrial Automation Coimbatore Phone, YM Automation Address, Special Purpose Machine Quote, Control Panel Inquiry Coimbatore"
				canonical="https://ymautomation.com/#/contact"
			/>
			<div className="contact-content-wrapper">
				<div className="contact-main-grid">
					{/* Left Column: Contact Info & Map */}
					<motion.div
						className="contact-left-col"
						initial={{ x: -60, opacity: 0 }}
						animate={{ x: 0, opacity: 1 }}
						transition={{ duration: 0.7, delay: 0.1 }}
					>
						<h1 className="contact-page-title">
							<span className="contact-title-bar" />
							<span className="contact-title-main">
								Get In Touch
							</span>
						</h1>
						<p className="contact-subtitle-text">
							Please fill out the form below and we will get back
							to you as soon as possible.
						</p>

						<div className="contact-info-list">
							<a
								href="tel:+919489023450"
								className="contact-info-item"
							>
								<span className="info-icon-badge">
									<FaPhoneAlt />
								</span>
								<span className="info-text-label">
									+91 94890 23450
								</span>
							</a>

							<a
								href={`mailto:${CONTACT_EMAIL}`}
								className="contact-info-item"
							>
								<span className="info-icon-badge">
									<FaEnvelope />
								</span>
								<span className="info-text-label">
									{CONTACT_EMAIL}
								</span>
							</a>

							<div className="contact-info-item">
								<span className="info-icon-badge">
									<FaMapMarkerAlt />
								</span>
								<span className="info-text-label">
									No. 2/395-3, SF No. 240/2, Idigarai Road,
									NGGO Colony Post, Sengalipalayam, Coimbatore
									– 641022.
								</span>
							</div>
						</div>

						{/* Clean Map (Google UI cropped out, click opens Google Maps) */}
						<div className="contact-map-card">
							<iframe
								title="YM Automation Coimbatore Location Map"
								src={MAP_EMBED_URL}
								className="contact-map-frame"
								loading="lazy"
								referrerPolicy="no-referrer-when-downgrade"
								tabIndex={-1}
								aria-hidden="true"
							/>
							<span className="contact-map-pin" aria-hidden="true">
								<FaMapMarkerAlt />
							</span>
							<a
								href={MAP_LINK_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="contact-map-link"
								aria-label="Open YM Automation location in Google Maps"
							/>
						</div>
					</motion.div>

					{/* Right Column: Let's Talk Form */}
					<motion.div
						className="contact-right-col"
						initial={{ x: 60, opacity: 0 }}
						animate={{ x: 0, opacity: 1 }}
						transition={{ duration: 0.7, delay: 0.2 }}
					>
						<h2 className="form-heading">
							Let’s talk<span className="form-heading-dot">.</span>
						</h2>

						<div className="form-mode-toggle" role="tablist">
							<button
								type="button"
								role="tab"
								aria-selected={mode === "talk"}
								className={`form-mode-btn ${mode === "talk" ? "active" : ""}`}
								onClick={() => setMode("talk")}
							>
								<FiMessageCircle className="form-mode-icon" />
								Let’s Talk
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={mode === "appointment"}
								className={`form-mode-btn ${mode === "appointment" ? "active" : ""}`}
								onClick={() => setMode("appointment")}
							>
								<FiCalendar className="form-mode-icon" />
								Book an Appointment
							</button>
						</div>

						<form
							onSubmit={handleSubmit}
							className="contact-form-box"
						>
							<label className="form-field">
								<span className="form-label">Your Name *</span>
								<span className="form-input-wrap">
									<FiUser className="form-input-icon" />
									<input
										type="text"
										placeholder="Enter your name"
										required
										className="form-input-field"
										value={formData.name}
										onChange={updateField("name")}
									/>
								</span>
							</label>

							<label className="form-field">
								<span className="form-label">Email *</span>
								<span className="form-input-wrap">
									<FiMail className="form-input-icon" />
									<input
										type="email"
										placeholder="Enter your email"
										required
										className="form-input-field"
										value={formData.email}
										onChange={updateField("email")}
									/>
								</span>
							</label>

							{mode === "appointment" && (
								<div className="form-row">
									<label className="form-field">
										<span className="form-label">
											Preferred Date *
										</span>
										<span className="form-input-wrap">
											<FiCalendar className="form-input-icon" />
											<input
												type="date"
												required
												className="form-input-field"
												value={formData.date}
												onChange={updateField("date")}
											/>
										</span>
									</label>
									<label className="form-field">
										<span className="form-label">
											Preferred Time *
										</span>
										<span className="form-input-wrap">
											<FiClock className="form-input-icon" />
											<input
												type="time"
												required
												className="form-input-field"
												value={formData.time}
												onChange={updateField("time")}
											/>
										</span>
									</label>
								</div>
							)}

							<label className="form-field">
								<span className="form-label">
									What would you like to discuss? *
								</span>
								<span className="form-input-wrap textarea">
									<FiEdit2 className="form-input-icon" />
									<textarea
										placeholder="Tell me a little about your project..."
										required
										className="form-input-field form-textarea-field"
										value={formData.message}
										onChange={updateField("message")}
									/>
								</span>
							</label>

							<button type="submit" className="form-submit-btn">
								<IoSend className="form-submit-icon" />
								{submitted ?
									"Thank You! Message Sent"
								: mode === "appointment" ?
									"Book Appointment"
								:	"Send Message"}
							</button>
						</form>
					</motion.div>
				</div>

				{/* Bottom Footer Card */}
				<motion.div
					className="contact-footer-card"
					initial={{ y: 40, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.7, delay: 0.3 }}
				>
					<svg
						className="footer-wave-bg"
						viewBox="0 0 1440 120"
						preserveAspectRatio="none"
						aria-hidden="true"
					>
						<path
							d="M0,60 C160,10 300,10 460,45 C620,80 760,90 920,55 C1080,20 1240,15 1440,50 L1440,120 L0,120 Z"
							fill="#ffe7a3"
						/>
						<path
							d="M0,80 C200,30 380,40 560,70 C740,100 900,60 1080,45 C1240,32 1360,55 1440,70 L1440,120 L0,120 Z"
							fill="#ffd45c"
							opacity="0.85"
						/>
						<path
							d="M0,95 C180,70 340,60 520,85 C700,110 880,95 1060,80 C1220,68 1340,85 1440,92 L1440,120 L0,120 Z"
							fill="#ffc21a"
							opacity="0.9"
						/>
					</svg>

					{/* Left Brand */}
					<div className="footer-brand-block">
						<img
							src={YmLogo}
							alt="YM Automation Pvt Ltd Logo"
							className="footer-logo-img"
						/>
						<div className="footer-brand-text">
							<h3 className="footer-company-name">
								YM Automation Pvt Ltd
							</h3>
							<p className="footer-tagline">
								The Mechatronics You Need
							</p>
						</div>
					</div>

					{/* Middle Quick Links */}
					<div className="footer-links-block">
						<h4 className="footer-links-title">Quick Link</h4>
						<ul className="footer-links-row">
							<li>
								<Link to="/" className="footer-nav-link">
									Home
								</Link>
							</li>
							<li>
								<Link to="/about" className="footer-nav-link">
									About
								</Link>
							</li>
							<li>
								<Link to="/services" className="footer-nav-link">
									Services
								</Link>
							</li>
							<li>
								<Link to="/gallery" className="footer-nav-link">
									Gallery
								</Link>
							</li>
						</ul>
					</div>

					{/* Right Social Badges */}
					<div className="footer-social-block">
						<h4 className="footer-social-title">Let’s do it!</h4>
						<div className="footer-social-icons">
							<a
								href="https://facebook.com"
								target="_blank"
								rel="noopener noreferrer"
								className="footer-social-badge"
								aria-label="Facebook"
							>
								<FaFacebookSquare />
							</a>
							<a
								href="https://instagram.com"
								target="_blank"
								rel="noopener noreferrer"
								className="footer-social-badge"
								aria-label="Instagram"
							>
								<RiInstagramFill />
							</a>
							<a
								href="https://linkedin.com"
								target="_blank"
								rel="noopener noreferrer"
								className="footer-social-badge"
								aria-label="LinkedIn"
							>
								<FaLinkedin />
							</a>
						</div>
					</div>
				</motion.div>

				<p className="contact-copyright-line">
					Copyright © 2026 YM Automation Pvt Ltd. All rights reserved.
				</p>
			</div>
		</motion.div>
	);
};

export default Contact;
