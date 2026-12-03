import { Mail, MapPin, Phone } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const contactInfo =[
  { icon: Mail, label: "Email", value: "mahamedamir.2026@gmail.com" },
  { icon: Phone, label: "Phone", value: "+201002097829 | +201020821285" },
  { icon: MapPin, label: "Location", value: "Cairo, Egypt" }
];
export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <ScrollReveal direction="up">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Have a project in mind or just want to say hi? Feel free to reach
              out!
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <ScrollReveal direction="right" delay={0.1}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactInfo.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{label}</p>
                        <a
                          href={label === "Email" ? `mailto:${value}` : label === "Phone" ? `tel:${value}` : undefined}
                          className="text-muted-foreground hover:text-primary"
                        >
                          {value}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-muted/50 border border-border rounded-lg p-6">
                <h4 className="font-semibold mb-2">
                  Available for freelance work
                </h4>
                <p className="text-muted-foreground">
                  I'm currently available for freelance projects and full-time
                  opportunities. Let's collaborate on something amazing!
                </p>
              </div>
            </div>
          </ScrollReveal>
          {/* TO DO: Contact Form */}
        </div>
      </div>
    </section>
  );
}
