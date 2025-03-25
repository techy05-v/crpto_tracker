import React, { useContext, useEffect, useState } from 'react';
import "./Home.css";
import { CoinContext } from '../../context/CoinContext';
import { Link } from 'react-router-dom';
const Home = () => {
    const { allCoin, currency } = useContext(CoinContext);
    const [displayCoin, setDisplayCoin] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    
    useEffect(() => {
        setDisplayCoin(allCoin);
    }, [allCoin]);
    
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim() === '') {
            setDisplayCoin(allCoin);
            return;
        }
        
        const filteredCoins = allCoin.filter(coin => 
            coin.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setDisplayCoin(filteredCoins);
    };
    
    const formatPercentage = (value) => {
        return (Math.floor(value * 100) / 100).toFixed(2) + '%';
    };
    
    return (
        <div className='home'>
            <div className='hero'>
                <h1>Discover & Trade<br/>Premium Cryptocurrencies</h1>
                <p>Access real-time data from the world's leading cryptocurrency marketplace. Track prices, analyze trends, and make informed decisions.</p>
                <form onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        placeholder='Search by coin name or symbol' 
                        list='coinlist'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <datalist id="coinlist">
                        {allCoin.map((item,index)=>(
                            <option key={index} value={item.name}/>

                        ))}
                    </datalist>
                    <button type='submit'>Search</button>
                </form>
            </div>
            
            <div className='crypto-table'>
                <div className="table-layout">
                    <p>Rank</p>
                    <p>Asset</p>
                    <p>Price</p>
                    <p style={{textAlign:"center"}}>24h Change</p>
                    <p className='market-cap'>Market Cap</p>
                </div>
                
                {displayCoin.slice(0, 10).map((coin, index) => (
                    <Link to={`/coin/${coin.id}`} className='table-layout' key={coin.id || index}>
                        <p className="rank-number">{coin.market_cap_rank}</p>
                        <div>
                            <img src={coin.image} alt={coin.name} />
                            <p>
                                {coin.name}
                                <span>{coin.symbol.toUpperCase()}</span>
                            </p>
                        </div>
                        <p className="price">{currency.symbol}{coin.current_price.toLocaleString()}</p>
                        <p className={coin.price_change_percentage_24h > 0 ? "green" : "red"}>
                            {coin.price_change_percentage_24h > 0 ? "+" : ""}
                            {formatPercentage(coin.price_change_percentage_24h)}
                        </p>
                        <p className='market-cap'>{currency.symbol}{coin.market_cap.toLocaleString()}</p>
                    </Link>
                ))}
                
                {displayCoin.length === 0 && (
                    <div className="table-layout" style={{justifyContent: "center", textAlign: "center", padding: "40px 20px"}}>
                        <p style={{gridColumn: "1 / span 5", fontSize: "16px", color: "#8b949e"}}>
                            No cryptocurrencies found matching your search.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;