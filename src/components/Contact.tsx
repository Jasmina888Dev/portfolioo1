import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import {
  Send,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { useState } from "react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  // const onSubmit = async (data: ContactFormData) => {
  //   setIsSubmitting(true);
  //   // Simulate API call
  //   await new Promise((resolve) => setTimeout(resolve, 1500));
  //   console.log("Form submitted:", data);
  //   setIsSubmitting(false);
  //   setIsSuccess(true);
  //   reset();
  //   setTimeout(() => setIsSuccess(false), 5000);
  // };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    const TOKEN = '8027833166:AAE9oiIZq1crvFakeZnABfON69QLIyDIAgI';
    const CHAT_ID = 1606692901;

    const text = `
📩 New Message from Portfolio

👤 Name: ${data.name}
📧 Email: ${data.email} 
📝 Subject: ${data.subject}
💬 Message: ${data.message}
  `;

    try {
      await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
        }),
      });

      setIsSuccess(true);
      reset();
    } catch (error) {
      console.error("Error:", error);
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold"
          >
            Let's work <span className="text-gradient">together</span>
          </motion.h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="p-8 rounded-3xl bg-secondary/50 border border-white/10 space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email</h4>
                  <p className="text-muted text-sm">
                    jasminajumabaeva888@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-accent/10 text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Location</h4>
                  <p className="text-muted text-sm">Kyrgyzstan Bishkek </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Phone</h4>
                  <p className="text-muted text-sm">+996 709 773 054</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-start gap-4">
              {[
                { icon: <Github size={20} />, href: "#" },
                { icon: <Linkedin size={20} />, href: "#" },
                { icon: <Twitter size={20} />, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary hover:text-primary transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted ml-1">
                    Name
                  </label>
                  <input
                    {...register("name", { required: true })}
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary outline-none transition-colors"
                    placeholder="Your Name"
                  />
                  {errors.name && (
                    <span className="text-xs text-red-500 ml-1">
                      Name is required
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted ml-1">
                    Email
                  </label>
                  <input
                    {...register("email", {
                      required: true,
                      pattern: /^\S+@\S+$/i,
                    })}
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <span className="text-xs text-red-500 ml-1">
                      Valid email is required
                    </span>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted ml-1">
                  Subject
                </label>
                <input
                  {...register("subject", { required: true })}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary outline-none transition-colors"
                  placeholder="How can I help you?"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted ml-1">
                  Message
                </label>
                <textarea
                  {...register("message", { required: true })}
                  rows={5}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-primary outline-none transition-colors resize-none"
                  placeholder="Your message here..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : isSuccess ? (
                  "Message Sent!"
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
