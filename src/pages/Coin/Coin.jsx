import React, { useContext, useEffect, useState } from 'react';
import "./Coin.css";
import { useParams } from 'react-router-dom';
import { CoinContext } from '../../context/CoinContext';
import LineChart from '../../components/Linechart/LineChart';

const Coin = () => {
    const { coinId } = useParams();
    const [coinData, setCoinData] = useState(null);
    const [historicalData, setHistoricalData] = useState(null);
    const { currency } = useContext(CoinContext);
    
    useEffect(() => {
        let isMounted = true;
        
        const fetchCoinData = async () => {
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json', 
                    'x-cg-demo-api-key': 'CG-7MvXLbpcFtMkF78EKqqCJF5u'
                }
            };
            
            try {
                const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`, options);
                const data = await response.json();
                
                if (isMounted) {
                    setCoinData(data);
                }
            } catch (err) {
                console.error(err);
            }
        };
        
        const fetchHistoricalData = async () => {
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json', 
                    'x-cg-demo-api-key': 'CG-7MvXLbpcFtMkF78EKqqCJF5u'
                }
            };
            
            try {
                const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`, options);
                const data = await response.json();
                
                if (isMounted) {
                    setHistoricalData(data);
                }
            } catch (err) {
                console.error(err);
            }
        };
        
        fetchCoinData();
        fetchHistoricalData();
        
        // Cleanup function
        return () => {
            isMounted = false;
        };
    }, [coinId, currency]); // Include both coinId and currency in dependencies
    
    if (coinData && historicalData && coinData.image) {
        return (
            <div className='coin'>
                <div className='coin-name'>
                    <img src={coinData.image.large} alt={coinData.name} />
                    <p><b>{coinData.name} ({coinData.symbol.toUpperCase()})</b></p>
                </div>
                <div className='coin-chart'>
                    <LineChart historicalData={historicalData}/>
                </div>

                <div className="coin-info">
                    <ul>
                        <li>Crpto Market Rank</li>
                        <li>{coinData.market_cap_rank}</li>
                    </ul>
                    <ul>
                        <li>Current Price</li>
                        <li>{currency.symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}</li>
                    </ul>
                    <ul>
                        <li>Market Cap</li>
                        <li>{currency.symbol} {coinData.market_data.market_cap[currency.name].toLocaleString()}</li>
                    </ul>
                    <ul>
                        <li>24 hour high</li>
                        <li>{currency.symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}</li>
                    </ul>
                </div>
            </div>
        );
    } else {
        return (
            <div className='spinner'>
                <div className='spin'></div>
            </div>
        );
    }
};

export default Coin;