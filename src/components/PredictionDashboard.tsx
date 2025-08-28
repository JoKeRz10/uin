import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Star, 
  AlertTriangle, 
  Target,
  Clock,
  BarChart3,
  Activity,
  Zap,
  ArrowLeft
} from "lucide-react";

// Mock stock data
const mockStocks = [
  { symbol: "AAPL", name: "Apple Inc.", price: 185.42, change: 2.4, prediction: 187.21, confidence: 92 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 142.83, change: -1.2, prediction: 145.67, confidence: 89 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.15, change: 5.8, prediction: 252.30, confidence: 94 },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 378.92, change: 1.5, prediction: 382.14, confidence: 91 },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 156.78, change: -0.8, prediction: 159.42, confidence: 87 }
];

const mockWatchlist = ["AAPL", "GOOGL", "TSLA", "NVDA", "META"];

interface PredictionDashboardProps {
  onBackToHome: () => void;
  onGoToPortfolio: () => void;
}

export function PredictionDashboard({ onBackToHome, onGoToPortfolio }: PredictionDashboardProps) {
  const [selectedStock, setSelectedStock] = useState(mockStocks[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [timeframe, setTimeframe] = useState("1h");
  const [isLoading, setIsLoading] = useState(false);

  const generateMockChartData = () => {
    const basePrice = selectedStock.price;
    const data = [];
    for (let i = 0; i < 50; i++) {
      const variance = (Math.random() - 0.5) * 10;
      data.push({
        time: i,
        price: basePrice + variance,
        predicted: i > 35 ? basePrice + variance + (Math.random() * 5) : null
      });
    }
    return data;
  };

  const chartData = generateMockChartData();

  const handleStockSearch = (query: string) => {
    setSearchQuery(query);
    const foundStock = mockStocks.find(stock => 
      stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
      stock.name.toLowerCase().includes(query.toLowerCase())
    );
    if (foundStock) {
      setSelectedStock(foundStock);
    }
  };

  const generatePrediction = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedStock(prev => ({
        ...prev,
        prediction: prev.price + (Math.random() - 0.5) * 10,
        confidence: Math.floor(Math.random() * 15) + 85
      }));
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={onBackToHome}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <img src="/src/assets/logo.png" alt="StockEye AI Logo" className="w-8 h-8" />
                <div>
                  <span className="text-xl font-semibold">StockEye AI</span>
                  <Badge variant="secondary" className="ml-2 text-xs">Pro</Badge>
                </div>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={onBackToHome} className="text-muted-foreground hover:text-foreground transition-colors">Home</button>
              <a href="#dashboard" className="text-foreground font-medium">Dashboard</a>
              <button onClick={onGoToPortfolio} className="text-muted-foreground hover:text-foreground transition-colors">Portfolio</button>
              <a href="#alerts" className="text-muted-foreground hover:text-foreground transition-colors">Alerts</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline">Free Trial</Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto">
        <div className="py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-semibold">AI Stock Predictions</h1>
            <p className="text-muted-foreground">Real-time market analysis and price predictions powered by advanced AI</p>
          </div>
          
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar - Watchlist */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Watchlist
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockWatchlist.map((symbol) => {
                    const stock = mockStocks.find(s => s.symbol === symbol) || mockStocks[0];
                    return (
                      <div 
                        key={symbol}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                        onClick={() => setSelectedStock(stock)}
                      >
                        <div>
                          <div className="font-medium">{symbol}</div>
                          <div className="text-sm text-muted-foreground">${stock.price}</div>
                        </div>
                        <div className={`text-sm ${stock.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {stock.change >= 0 ? '+' : ''}{stock.change}%
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={generatePrediction} disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Activity className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 mr-2" />
                        Generate Prediction
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="w-full">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Risk Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Search Bar */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search stocks (e.g., AAPL, Apple)"
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => handleStockSearch(e.target.value)}
                      />
                    </div>
                    <Select value={timeframe} onValueChange={setTimeframe}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1h">1 Hour</SelectItem>
                        <SelectItem value="1d">1 Day</SelectItem>
                        <SelectItem value="1w">1 Week</SelectItem>
                        <SelectItem value="1m">1 Month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Stock Overview */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">{selectedStock.symbol}</CardTitle>
                      <CardDescription>{selectedStock.name}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      Live
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Current Price</p>
                      <p className="text-3xl font-bold">${selectedStock.price}</p>
                      <div className={`flex items-center gap-1 text-sm ${
                        selectedStock.change >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {selectedStock.change >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change}%
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">AI Prediction ({timeframe})</p>
                      <p className="text-2xl font-bold text-primary">${selectedStock.prediction}</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedStock.prediction > selectedStock.price ? '+' : ''}
                        ${(selectedStock.prediction - selectedStock.price).toFixed(2)}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Confidence Score</p>
                      <div className="space-y-2">
                        <Progress value={selectedStock.confidence} className="h-2" />
                        <p className="text-sm font-medium">{selectedStock.confidence}%</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Risk Level</p>
                      <Badge variant={selectedStock.confidence > 90 ? "default" : "secondary"}>
                        {selectedStock.confidence > 90 ? "Low Risk" : "Medium Risk"}
                      </Badge>
                      <p className="text-xs text-muted-foreground">Based on volatility</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Price Chart & Prediction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80 bg-gradient-to-br from-muted/50 to-background rounded-lg p-6 flex items-end justify-center">
                    <div className="flex items-end space-x-1 h-full w-full">
                      {chartData.map((point, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center">
                          <div 
                            className={`w-full rounded-t-sm transition-all duration-300 hover:opacity-80 ${
                              point.predicted 
                                ? 'bg-primary/40 border-t-2 border-primary border-dashed' 
                                : 'bg-primary/80'
                            }`}
                            style={{ 
                              height: `${Math.max(10, (point.price / selectedStock.price) * 60)}%` 
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                    <span>Historical Data</span>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-primary/80 rounded"></div>
                        <span>Historical</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-primary/40 border border-primary border-dashed rounded"></div>
                        <span>Predicted</span>
                      </div>
                    </div>
                    <span>Future Prediction</span>
                  </div>
                </CardContent>
              </Card>

              {/* Analysis Tabs */}
              <Tabs defaultValue="technical" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="technical">Technical Analysis</TabsTrigger>
                  <TabsTrigger value="sentiment">Market Sentiment</TabsTrigger>
                  <TabsTrigger value="news">News Impact</TabsTrigger>
                </TabsList>
                
                <TabsContent value="technical" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Key Indicators</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">RSI (14)</span>
                          <span className="font-medium">67.2</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">MACD</span>
                          <span className="font-medium text-green-500">+2.4</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Moving Average (20)</span>
                          <span className="font-medium">$182.15</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Volume</span>
                          <span className="font-medium">45.2M</span>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Support & Resistance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Resistance 1</span>
                          <span className="font-medium text-red-500">$188.50</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Current</span>
                          <span className="font-medium">${selectedStock.price}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Support 1</span>
                          <span className="font-medium text-green-500">$182.10</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Support 2</span>
                          <span className="font-medium text-green-500">$179.80</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="sentiment" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Market Sentiment Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Overall Sentiment</span>
                          <Badge variant="default">Bullish</Badge>
                        </div>
                        <Progress value={72} className="h-2" />
                        <p className="text-xs text-muted-foreground">72% Positive sentiment</p>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 pt-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-green-500">68%</p>
                          <p className="text-xs text-muted-foreground">Bullish</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-yellow-500">20%</p>
                          <p className="text-xs text-muted-foreground">Neutral</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-red-500">12%</p>
                          <p className="text-xs text-muted-foreground">Bearish</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="news" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recent News Impact</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">Q4 Earnings Beat Expectations</p>
                            <p className="text-xs text-muted-foreground">Positive impact • 2 hours ago</p>
                          </div>
                          <Badge variant="secondary" className="text-green-500">+2.1%</Badge>
                        </div>
                        
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">New Product Launch Announced</p>
                            <p className="text-xs text-muted-foreground">Neutral impact • 5 hours ago</p>
                          </div>
                          <Badge variant="secondary">+0.3%</Badge>
                        </div>
                        
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">Market Volatility Concerns</p>
                            <p className="text-xs text-muted-foreground">Watch closely • 1 day ago</p>
                          </div>
                          <Badge variant="secondary" className="text-yellow-600">-0.5%</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}