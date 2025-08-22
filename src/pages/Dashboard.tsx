import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

interface MarketData {
  pair: string;
  price: number;
  change: number;
  volume: number;
}

interface Position {
  pair: string;
  size: number;
  entry: number;
  leverage: number;
  pnl: number;
  pnlPercent: number;
  liquidation: number;
}

const marketData: MarketData[] = [
  { pair: 'BTC/USD', price: 42568.75, change: 2.34, volume: 1245678 },
  { pair: 'ETH/USD', price: 2345.67, change: -1.23, volume: 987654 },
  { pair: 'SOL/USD', price: 123.45, change: 5.67, volume: 456789 },
  { pair: 'AVAX/USD', price: 34.56, change: -0.45, volume: 234567 },
];

const positions: Position[] = [
  { pair: 'BTC/USD', size: 0.5, entry: 41200, leverage: 10, pnl: 684.37, pnlPercent: 3.32, liquidation: 37080 },
  { pair: 'ETH/USD', size: 5, entry: 2400, leverage: 5, pnl: -271.65, pnlPercent: -2.26, liquidation: 2040 },
];

const Dashboard: React.FC = () => {
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [orderSide, setOrderSide] = useState<'buy' | 'sell'>('buy');
  const [selectedPair, setSelectedPair] = useState('BTC/USD');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');
  const [leverage, setLeverage] = useState(10);

  const handlePlaceOrder = () => {
    // Placeholder for order placement logic
    console.log('Order placed:', {
      type: orderType,
      side: orderSide,
      pair: selectedPair,
      amount,
      price: orderType === 'limit' ? price : 'market',
      leverage,
    });
  };

  return (
    <div className="py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Market Data */}
        <div className="lg:col-span-1">
          <Card className="mb-6">
            <h2 className="text-xl font-bold mb-4">Markets</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Pair
                    </th>
                    <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      24h
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {marketData.map((market) => (
                    <tr 
                      key={market.pair} 
                      className={`hover:bg-gray-50 cursor-pointer ${selectedPair === market.pair ? 'bg-primary-light/20' : ''}`}
                      onClick={() => setSelectedPair(market.pair)}
                    >
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                        {market.pair}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900">
                        ${market.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className={`px-4 py-3 whitespace-nowrap text-sm text-right ${market.change >= 0 ? 'text-success' : 'text-error'}`}>
                        {market.change >= 0 ? '+' : ''}{market.change}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold mb-4">Your Positions</h2>
            {positions.length > 0 ? (
              <div className="space-y-4">
                {positions.map((position) => (
                  <div key={position.pair} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center">
                        <Badge variant={position.size > 0 ? 'success' : 'error'}>
                          {position.size > 0 ? 'Long' : 'Short'}
                        </Badge>
                        <span className="ml-2 font-bold">{position.pair}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {position.leverage}x
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                      <div>
                        <div className="text-gray-500">Size</div>
                        <div>{Math.abs(position.size)} {position.pair.split('/')[0]}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Entry Price</div>
                        <div>${position.entry.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Mark Price</div>
                        <div>${marketData.find(m => m.pair === position.pair)?.price.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Liq. Price</div>
                        <div>${position.liquidation.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className={`font-bold ${position.pnl >= 0 ? 'text-success' : 'text-error'}`}>
                        ${position.pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        <span className="text-sm ml-1">({position.pnlPercent >= 0 ? '+' : ''}{position.pnlPercent}%)</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm" className="text-error border-error hover:bg-error-light">Close</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>You don't have any open positions.</p>
                <p className="mt-2">Start trading to open positions.</p>
              </div>
            )}
          </Card>
        </div>

        {/* Middle Column - Chart */}
        <div className="lg:col-span-1">
          <Card className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">{selectedPair}</h2>
              <div className="flex items-center">
                <span className={`font-bold ${marketData.find(m => m.pair === selectedPair)?.change! >= 0 ? 'text-success' : 'text-error'}`}>
                  ${marketData.find(m => m.pair === selectedPair)?.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className={`ml-2 text-sm ${marketData.find(m => m.pair === selectedPair)?.change! >= 0 ? 'text-success' : 'text-error'}`}>
                  {marketData.find(m => m.pair === selectedPair)?.change! >= 0 ? '+' : ''}
                  {marketData.find(m => m.pair === selectedPair)?.change}%
                </span>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg h-80 flex items-center justify-center">
              <p className="text-gray-500">Trading chart will be displayed here</p>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold mb-4">Order Form</h2>
            <div className="mb-4">
              <div className="flex mb-4">
                <Button
                  variant={orderType === 'market' ? 'primary' : 'outline'}
                  className="flex-1 rounded-r-none"
                  onClick={() => setOrderType('market')}
                >
                  Market
                </Button>
                <Button
                  variant={orderType === 'limit' ? 'primary' : 'outline'}
                  className="flex-1 rounded-l-none"
                  onClick={() => setOrderType('limit')}
                >
                  Limit
                </Button>
              </div>

              <div className="flex mb-4">
                <Button
                  variant={orderSide === 'buy' ? 'success' : 'outline'}
                  className={`flex-1 rounded-r-none ${orderSide === 'buy' ? 'bg-success text-white' : 'text-success border-success'}`}
                  onClick={() => setOrderSide('buy')}
                >
                  Buy / Long
                </Button>
                <Button
                  variant={orderSide === 'sell' ? 'error' : 'outline'}
                  className={`flex-1 rounded-l-none ${orderSide === 'sell' ? 'bg-error text-white' : 'text-error border-error'}`}
                  onClick={() => setOrderSide('sell')}
                >
                  Sell / Short
                </Button>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount ({selectedPair.split('/')[0]})
                </label>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input"
                  placeholder="0.00"
                />
              </div>

              {orderType === 'limit' && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price (USD)
                  </label>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="input"
                    placeholder="0.00"
                  />
                </div>
              )}

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Leverage: {leverage}x
                </label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={leverage}
                  onChange={(e) => setLeverage(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1x</span>
                  <span>25x</span>
                  <span>50x</span>
                  <span>75x</span>
                  <span>100x</span>
                </div>
              </div>

              <Button
                variant={orderSide === 'buy' ? 'success' : 'error'}
                className="w-full"
                onClick={handlePlaceOrder}
              >
                {orderSide === 'buy' ? 'Buy / Long' : 'Sell / Short'} {selectedPair.split('/')[0]}
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column - Order Book & Trades */}
        <div className="lg:col-span-1">
          <Card className="mb-6">
            <h2 className="text-xl font-bold mb-4">Order Book</h2>
            <div className="grid grid-cols-3 text-xs font-medium text-gray-500 uppercase mb-2">
              <div>Price (USD)</div>
              <div className="text-right">Size</div>
              <div className="text-right">Total</div>
            </div>
            
            {/* Sell orders */}
            <div className="mb-4">
              {[...Array(5)].map((_, i) => {
                const price = marketData.find(m => m.pair === selectedPair)?.price! * (1 + (0.001 * (5 - i)));
                const size = Math.random() * 10;
                return (
                  <div key={`sell-${i}`} className="grid grid-cols-3 text-sm py-1 border-b border-gray-100">
                    <div className="text-error">{price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-right">{size.toFixed(4)}</div>
                    <div className="text-right">{(price * size).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                  </div>
                );
              })}
            </div>
            
            {/* Current price */}
            <div className="grid grid-cols-3 text-sm py-2 bg-gray-50 font-bold mb-4">
              <div className="text-primary">
                {marketData.find(m => m.pair === selectedPair)?.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="text-right col-span-2">
                <span className={marketData.find(m => m.pair === selectedPair)?.change! >= 0 ? 'text-success' : 'text-error'}>
                  {marketData.find(m => m.pair === selectedPair)?.change! >= 0 ? '+' : ''}
                  {marketData.find(m => m.pair === selectedPair)?.change}%
                </span>
              </div>
            </div>
            
            {/* Buy orders */}
            <div>
              {[...Array(5)].map((_, i) => {
                const price = marketData.find(m => m.pair === selectedPair)?.price! * (1 - (0.001 * (i + 1)));
                const size = Math.random() * 10;
                return (
                  <div key={`buy-${i}`} className="grid grid-cols-3 text-sm py-1 border-b border-gray-100">
                    <div className="text-success">{price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    <div className="text-right">{size.toFixed(4)}</div>
                    <div className="text-right">{(price * size).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold mb-4">Recent Trades</h2>
            <div className="grid grid-cols-3 text-xs font-medium text-gray-500 uppercase mb-2">
              <div>Price (USD)</div>
              <div className="text-right">Size</div>
              <div className="text-right">Time</div>
            </div>
            
            {[...Array(10)].map((_, i) => {
              const isBuy = Math.random() > 0.5;
              const price = marketData.find(m => m.pair === selectedPair)?.price! * (1 + (isBuy ? 1 : -1) * (Math.random() * 0.002));
              const size = Math.random() * 5;
              const time = new Date(Date.now() - Math.random() * 1000 * 60 * 10);
              return (
                <div key={`trade-${i}`} className="grid grid-cols-3 text-sm py-1 border-b border-gray-100">
                  <div className={isBuy ? 'text-success' : 'text-error'}>
                    {price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="text-right">{size.toFixed(4)}</div>
                  <div className="text-right text-gray-500">
                    {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

