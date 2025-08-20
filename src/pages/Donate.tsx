import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, DollarSign, Dog, Stethoscope, Home, Truck } from "lucide-react";
import Navigation from "@/components/Navigation";

const donationOptions = [
  { amount: 10, description: "Feeds 2 dogs for a day" },
  { amount: 25, description: "Feeds 5 dogs for a week" },
  { amount: 50, description: "Basic vet checkup for one dog" },
  { amount: 100, description: "Vaccination package for one dog" },
  { amount: 250, description: "Emergency medical treatment" },
  { amount: 500, description: "Complete rehabilitation for one dog" }
];

const impactStories = [
  {
    icon: Dog,
    title: "Rescue Operations",
    description: "Your donations fund our rescue vehicles and emergency response team to save dogs from dangerous situations.",
    percentage: 35
  },
  {
    icon: Stethoscope,
    title: "Medical Care",
    description: "Veterinary treatment, vaccinations, spaying/neutering, and emergency medical procedures.",
    percentage: 30
  },
  {
    icon: Home,
    title: "Shelter & Care",
    description: "Safe housing, daily food, enrichment activities, and behavioral rehabilitation programs.",
    percentage: 25
  },
  {
    icon: Truck,
    title: "Operations",
    description: "Transportation, administrative costs, and maintaining our rescue facilities and equipment.",
    percentage: 10
  }
];

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [currentGoal] = useState({ raised: 12500, target: 20000 });

  const handleDonate = () => {
    const amount = selectedAmount || parseFloat(customAmount);
    if (amount) {
      // In a real app, this would integrate with a payment processor
      alert(`Thank you for your ${isRecurring ? 'monthly' : 'one-time'} donation of $${amount}!`);
    }
  };

  const progressPercentage = (currentGoal.raised / currentGoal.target) * 100;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Help Us Save More Lives
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every donation makes a difference in the life of a rescue dog. Help us provide food, 
            medical care, and safe shelter while we find them loving forever homes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-6 w-6 text-red-500" />
                  Make a Donation
                </CardTitle>
                <CardDescription>
                  Choose an amount that fits your budget - every dollar helps save lives
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Donation Type Toggle */}
                <div className="flex bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setIsRecurring(false)}
                    className={`flex-1 py-2 px-4 rounded-md transition-all ${
                      !isRecurring 
                        ? 'bg-white shadow-sm font-medium' 
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    One-time
                  </button>
                  <button
                    onClick={() => setIsRecurring(true)}
                    className={`flex-1 py-2 px-4 rounded-md transition-all ${
                      isRecurring 
                        ? 'bg-white shadow-sm font-medium' 
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Monthly
                  </button>
                </div>

                {/* Preset Amounts */}
                <div>
                  <h3 className="font-medium mb-3">Select Amount</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {donationOptions.map((option) => (
                      <button
                        key={option.amount}
                        onClick={() => {
                          setSelectedAmount(option.amount);
                          setCustomAmount("");
                        }}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          selectedAmount === option.amount
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="font-bold text-lg">${option.amount}</div>
                        <div className="text-sm text-muted-foreground">
                          {option.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <h3 className="font-medium mb-3">Or Enter Custom Amount</h3>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <input
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount(null);
                      }}
                      className="pl-10 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Donation Button */}
                <Button 
                  onClick={handleDonate}
                  className="w-full h-12 text-lg"
                  disabled={!selectedAmount && !customAmount}
                >
                  <Heart className="h-5 w-5 mr-2" />
                  Donate ${selectedAmount || customAmount || '0'} {isRecurring ? 'Monthly' : 'Now'}
                </Button>

                {/* Payment Methods */}
                <div className="text-center text-sm text-muted-foreground">
                  <p>Secure payment powered by Stripe</p>
                  <p className="mt-1">We accept all major credit cards and PayPal</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Goal */}
            <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Current Goal</CardTitle>
                <CardDescription>Emergency Medical Fund</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Progress value={progressPercentage} className="h-3" />
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">${currentGoal.raised.toLocaleString()}</span>
                    <span className="text-muted-foreground">${currentGoal.target.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {Math.round(progressPercentage)}% funded • ${(currentGoal.target - currentGoal.raised).toLocaleString()} remaining
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Impact Breakdown */}
            <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">How Your Money Helps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {impactStories.map((impact, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <impact.icon className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-medium text-sm">{impact.title}</h4>
                          <span className="text-xs text-muted-foreground">{impact.percentage}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{impact.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tax Deductible */}
            <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-medium mb-2">Tax Deductible</h3>
                  <p className="text-sm text-muted-foreground">
                    Home4Dogs is a registered 501(c)(3) nonprofit. Your donation is tax-deductible.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-center mb-8">Recent Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Luna's Surgery",
                description: "Thanks to donations, Luna received life-saving surgery and found her forever home.",
                amount: "$850 raised"
              },
              {
                title: "Puppy Vaccinations",
                description: "5 puppies received their full vaccination series and are now adoption-ready.",
                amount: "$300 raised"
              },
              {
                title: "Emergency Rescue",
                description: "Quick response team rescued 3 dogs from a dangerous situation.",
                amount: "$500 raised"
              }
            ].map((story, index) => (
              <Card key={index} className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <h3 className="font-medium mb-2">{story.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{story.description}</p>
                  <div className="text-sm font-medium text-green-600">{story.amount}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}