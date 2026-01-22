import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Building2,
  Stethoscope,
  Calendar,
  Users,
  Shield,
  Clock,
  HeartPulse,
  Activity,
} from 'lucide-react';

const HomePage = () => {
  const services = [
    { icon: <Stethoscope className="h-8 w-8" />, title: 'Expert Medical Care', description: 'Access to qualified healthcare professionals' },
    { icon: <Calendar className="h-8 w-8" />, title: 'Easy Appointments', description: 'Book and manage appointments online' },
    { icon: <HeartPulse className="h-8 w-8" />, title: 'Patient Records', description: 'Secure electronic health records' },
    { icon: <Shield className="h-8 w-8" />, title: 'Insurance Support', description: 'Comprehensive insurance handling' },
    { icon: <Activity className="h-8 w-8" />, title: 'Lab & Diagnostics', description: 'State-of-the-art testing facilities' },
    { icon: <Clock className="h-8 w-8" />, title: '24/7 Emergency', description: 'Round-the-clock emergency services' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold">HealthCare HMS</h1>
              <p className="text-xs text-muted-foreground">Hospital Management System</p>
            </div>
          </div>
          <Link to="/login">
            <Button>Login</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <HeartPulse className="h-4 w-4" />
            Modern Healthcare Management
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Comprehensive Hospital
            <span className="block text-primary">Management System</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Streamline your healthcare operations with our integrated hospital management solution. 
            From patient registration to billing, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login?type=staff">
              <Button size="lg" className="w-full sm:w-auto">
                <Users className="mr-2 h-5 w-5" />
                Staff Login
              </Button>
            </Link>
            <Link to="/login?type=patient">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Patient Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-muted-foreground">Healthcare Staff</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">50K+</p>
              <p className="text-muted-foreground">Patients Served</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">20+</p>
              <p className="text-muted-foreground">Departments</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">24/7</p>
              <p className="text-muted-foreground">Emergency Care</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Our Services</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Experience comprehensive healthcare services powered by our advanced management system
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-primary mb-4">{service.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Departments</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Emergency', 'Radiology', 'Laboratory', 'Pharmacy'].map((dept) => (
              <div key={dept} className="bg-card px-6 py-3 rounded-full border border-border shadow-sm">
                {dept}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-card">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Building2 className="h-6 w-6 text-primary" />
            <span className="font-bold">HealthCare HMS</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 HealthCare Hospital Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
