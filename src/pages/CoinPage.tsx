
import { useEffect, useState } from "react";
import styled from "styled-components";
import { Main } from "../styles/styles.tsx";
import { FaBitcoin, FaCoins } from "react-icons/fa";

type Coin = {
    id: string;
    name: string;
    symbol: string;
    rank: string;
    price_usd: string;
    percent_change_24h: string;
    volume24: string;
    market_cap_usd: string;
};

const Page = styled(Main)`
    padding: 30px 38px;
    display: grid;
    grid-template-columns: 1fr 350px;
    gap: 24px;
    background-color: ${props => props.theme.color.background};

    @media (max-width: 850px) {
        grid-template-columns: 1fr;
    }
`;

const CoinContainer = styled.section`
    min-width: 0;
    padding: 28px;
    border-radius: 16px;
    background-color: ${props => props.theme.color.muted};

    h1 {
        color: ${props => props.theme.color.text};
        font-size: 25px;
        margin-bottom: 8px;
    }

    > p {
        color: ${props => props.theme.color.text};
        opacity: 0.6;
        font-size: 14px;
        margin-bottom: 25px;
    }
`;

const CoinList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const CoinItem = styled.button<{ $active: boolean }>`
    width: 100%;
    display: grid;
    grid-template-columns: 35px 1fr auto;
    align-items: center;
    gap: 12px;
    padding: 15px;
    border: none;
    border-radius: 9px;
    background-color: ${props =>
    props.$active ? `${props.theme.color.primary}18` : props.theme.color.background};
    cursor: pointer;
    text-align: left;

    .coin-icon {
        width: 35px;
        height: 35px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        background-color: ${props => props.theme.color.primary}20;
        color: ${props => props.theme.color.primary};
    }

    .coin-name {
        color: ${props => props.theme.color.text};
        font-size: 14px;
        font-weight: 600;
    }

    .coin-symbol {
        display: block;
        margin-top: 4px;
        color: ${props => props.theme.color.text};
        opacity: 0.5;
        font-size: 12px;
    }

    .coin-price {
        color: ${props => props.theme.color.text};
        font-size: 14px;
        font-weight: 600;
        text-align: right;
    }

    .coin-change {
        display: block;
        margin-top: 4px;
        font-size: 12px;
        text-align: right;
    }
`;

const DetailPanel = styled.aside`
    min-width: 0;
    padding: 28px;
    border-radius: 16px;
    background-color: ${props => props.theme.color.muted};

    h2 {
        color: ${props => props.theme.color.text};
        font-size: 20px;
        margin-bottom: 25px;
    }

    .detail-icon {
        width: 65px;
        height: 65px;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 15px;
        border-radius: 16px;
        background-color: ${props => props.theme.color.primary}20;
        color: ${props => props.theme.color.primary};
        font-size: 30px;
    }

    .coin-title {
        color: ${props => props.theme.color.text};
        font-size: 22px;
        font-weight: 700;
    }

    .coin-symbol {
        margin-top: 5px;
        color: ${props => props.theme.color.text};
        opacity: 0.5;
        font-size: 13px;
    }

    .price {
        margin: 25px 0;
        color: ${props => props.theme.color.primary};
        font-size: 27px;
        font-weight: 700;
        overflow-wrap: anywhere;
    }

    .info-list {
        display: flex;
        flex-direction: column;
        gap: 18px;
        margin-top: 20px;
    }

    .info-item {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        font-size: 13px;
    }

    .info-label {
        color: ${props => props.theme.color.text};
        opacity: 0.55;
    }

    .info-value {
        color: ${props => props.theme.color.text};
        font-weight: 600;
        text-align: right;
        overflow-wrap: anywhere;
    }
`;

const Message = styled.p`
    padding: 30px 0;
    color: ${props => props.theme.color.text};
    opacity: 0.6;
    text-align: center;
    font-size: 14px;
`;

function formatPrice(value: string) {
    const price = Number(value);

    if (!Number.isFinite(price)) {
        return "-";
    }

    return `$${price.toLocaleString("en-US", {
        maximumFractionDigits: 6,
    })}`;
}

function formatMoney(value: string) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return "-";
    }

    return `$${number.toLocaleString("en-US", {
        maximumFractionDigits: 0,
    })}`;
}

function CoinPage() {
    const [coins, setCoins] = useState<Coin[]>([]);
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const getCoins = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "https://api.coinlore.net/api/tickers/?start=0&limit=20",
                );

                if (!response.ok) {
                    throw new Error("코인 정보를 불러오지 못했습니다.");
                }

                const result = await response.json();

                setCoins(result.data);
                setSelectedCoin(result.data[0] ?? null);
            } catch (error) {
                console.error(error);
                setError("코인 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
            } finally {
                setLoading(false);
            }
        };

        getCoins();
    }, []);

    return (
        <Page>
            <CoinContainer>
                <h1>Coin Tracker</h1>
                <p>실시간 가상화폐 시세와 정보를 확인해 보세요.</p>

                {loading ? (
                    <Message>코인 정보를 불러오는 중입니다...</Message>
                ) : error ? (
                    <Message>{error}</Message>
                ) : (
                    <CoinList>
                        {coins.map(coin => {
                            const change = Number(coin.percent_change_24h);
                            const isPositive = change >= 0;

                            return (
                                <CoinItem
                                    key={coin.id}
                                    $active={selectedCoin?.id === coin.id}
                                    onClick={() => setSelectedCoin(coin)}
                                >
                                    <span className="coin-icon">
                                        <FaBitcoin />
                                    </span>

                                    <span>
                                        <span className="coin-name">{coin.name}</span>
                                        <span className="coin-symbol">
                                            {coin.symbol} · #{coin.rank}
                                        </span>
                                    </span>

                                    <span>
                                        <span className="coin-price">
                                            {formatPrice(coin.price_usd)}
                                        </span>
                                        <span
                                            className="coin-change"
                                            style={{
                                                color: isPositive ? "#26a69a" : "#ef5350",
                                            }}
                                        >
                                            {isPositive ? "+" : ""}
                                            {change.toFixed(2)}%
                                        </span>
                                    </span>
                                </CoinItem>
                            );
                        })}
                    </CoinList>
                )}
            </CoinContainer>

            <DetailPanel>
                <h2>Coin Details</h2>

                {selectedCoin ? (
                    <>
                        <div className="detail-icon">
                            <FaCoins />
                        </div>

                        <div className="coin-title">{selectedCoin.name}</div>
                        <div className="coin-symbol">{selectedCoin.symbol}</div>

                        <div className="price">
                            {formatPrice(selectedCoin.price_usd)}
                        </div>

                        <div className="info-list">
                            <div className="info-item">
                                <span className="info-label">순위</span>
                                <span className="info-value">
                                    #{selectedCoin.rank}
                                </span>
                            </div>

                            <div className="info-item">
                                <span className="info-label">24시간 변동률</span>
                                <span
                                    className="info-value"
                                    style={{
                                        color:
                                            Number(selectedCoin.percent_change_24h) >= 0
                                                ? "#26a69a"
                                                : "#ef5350",
                                    }}
                                >
                                    {Number(selectedCoin.percent_change_24h) >= 0
                                        ? "+"
                                        : ""}
                                    {Number(selectedCoin.percent_change_24h).toFixed(2)}%
                                </span>
                            </div>

                            <div className="info-item">
                                <span className="info-label">거래량</span>
                                <span className="info-value">
                                    {formatMoney(selectedCoin.volume24)}
                                </span>
                            </div>

                            <div className="info-item">
                                <span className="info-label">시가총액</span>
                                <span className="info-value">
                                    {formatMoney(selectedCoin.market_cap_usd)}
                                </span>
                            </div>
                        </div>
                    </>
                ) : (
                    <Message>
                        {loading ? "정보를 불러오는 중입니다." : "코인을 선택해 주세요."}
                    </Message>
                )}
            </DetailPanel>
        </Page>
    );
}

export default CoinPage;
