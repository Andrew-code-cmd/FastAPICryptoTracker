import { Menu } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import CryptocurrencyCard from './components/CryptocurrencyCard';

const App = () => {
  const [currencies, setCurrencies] = useState([]);
  const [currencyID, setCurrencyID] = useState(1);
  const [currencyData, setCurrencyData] = useState(null);

  const fetchCurrencies = async () => {
    try {
      const resp = await axios.get('http://127.0.0.1:8000/currencies/');
      const currenciesResponse = resp.data || [];

      const menuItems = currenciesResponse.map((currency) => ({
        label: currency.name,
        key: String(currency.id),
      }));

      setCurrencies(menuItems);
    } catch (error) {
      console.error('Error loading currencies:', error);
    }
  };

  const fetchCurrency = async () => {
    try {
      const resp = await axios.get(`http://127.0.0.1:8000/currencies/${currencyID}`);
      const data = resp.data || {};

      const selectedCurrency =
        data[currencyID] ??
        Object.values(data)[0] ??
        null;

      setCurrencyData(selectedCurrency);
    } catch (error) {
      console.error('Error loading currency data:', error);
      setCurrencyData(null);
    }
  };

  useEffect(() => {
    fetchCurrencies();
  }, []);

  useEffect(() => {
    fetchCurrency();
  }, [currencyID]);

  const onClick = (e) => {
    setCurrencyID(Number(e.key));
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <Menu
        onClick={onClick}
        style={{ width: 256 }}
        defaultSelectedKeys={['1']}
        mode="inline"
        items={[
          {
            key: 'grp',
            label: 'Список криптовалют',
            type: 'group',
            children: currencies,
          },
        ]}
        className="h-screen overflow-scroll"
      />

      <div className="flex flex-1 items-center justify-center">
        <CryptocurrencyCard currency={currencyData} />
      </div>
    </div>
  );
};

export default App;
