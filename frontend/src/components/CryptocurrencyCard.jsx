import { Card, Space } from 'antd';

function CryptocurrencyCard({ currency }) {
  if (!currency) {
    return null;
  }

  const price = Math.round(currency.quote[0]['price'])
  const volume_24h = parseFloat(currency.quote[0]['percent_change_24h']).toFixed(2)
  const market_cap = Math.round(currency.quote[0]['market_cap'])

  return (
    <Space direction="vertical" size={16}>
      <Card
        title={
          <div className="flex items-center gap-3">
            <img
              src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${currency.id}.png`}
              alt={currency.name || 'Cryptocurrency'}
            />
            <span>{currency.name}</span>
          </div>
        }
        extra={<a href="#">More</a>}
        style={{ width: 300 }}
      >
        <p>Цена: ${price}</p>
        <p>Изменение цены за 24 часа: {volume_24h} %</p>
        <p>Текущая капитализация: ${market_cap}</p>
      </Card>
    </Space>
  );
}

export default CryptocurrencyCard;
