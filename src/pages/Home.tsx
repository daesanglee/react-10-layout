
import styled from "styled-components";
import { Link } from "react-router";
import { Main } from "../styles/styles.tsx";
import {
    FaCheckSquare,
    FaBitcoin,
    FaFilm,
    FaClipboardList,
    FaRocket,
    FaBook,
} from "react-icons/fa";

const Page = styled(Main)`
    padding: 0 38px 38px;
    background-color: ${props => props.theme.color.background};
    transition: background-color 0.2s;
`;

const Intro = styled.section`
    padding: 36px;
    margin-bottom: 28px;
    background-color: ${props => props.theme.color.muted};
    border: 0 !important;
    outline: none;
    border-radius: 18px;

    h1 {
        color: ${props => props.theme.color.primary};
        font-size: 30px;
        margin-bottom: 10px;
    }

    p {
        color: ${props => props.theme.color.text};
        opacity: 0.65;
        font-size: 13px;
    }
`;

const CardList = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;

    @media (max-width: 900px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
`;

const Card = styled(Link)`
    height: 186px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 16px;

    background-color: ${props => props.theme.color.muted};
    border: 0 !important;
    outline: none;
    border-radius: 16px;
    text-decoration: none;
    transition: 0.2s;

    &:hover {
        transform: translateY(-4px);
        border: 0 !important;
        outline: none;
        box-shadow: none;
    }

    &:focus,
    &:focus-visible,
    &:active {
        outline: none;
        border: 0 !important;
        box-shadow: none;
    }

    svg {
        color: ${props => props.theme.color.primary} !important;
        fill: ${props => props.theme.color.primary} !important;
        font-size: 36px;
    }

    h2 {
        color: ${props => props.theme.color.text};
        font-size: 17px;
    }

    p {
        color: ${props => props.theme.color.text};
        opacity: 0.65;
        font-size: 13px;
    }
`;

const menuItems = [
    {
        title: "투두리스트",
        description: "일 체계적인 일정 관리와 할 일 목록 기록",
        path: "/todo",
        icon: FaCheckSquare,
    },
    {
        title: "코인트래커",
        description: "실시간 가상화폐 시세 확인 및 정보 트래킹",
        path: "/coin",
        icon: FaBitcoin,
    },
    {
        title: "무비검색앱",
        description: "영화 데이터베이스 API를 활용한 영화 검색",
        path: "/movie",
        icon: FaFilm,
    },
    {
        title: "게시판",
        description: "기본적인 커뮤니티 게시판",
        path: "/board",
        icon: FaClipboardList,
    },
    {
        title: "로켓앱",
        description: "스페이스X의 로켓 발사 상태 및 상세 정보 조회",
        path: "/rocket",
        icon: FaRocket,
    },
    {
        title: "구글북스 검색앱",
        description: "구글 도서 데이터를 활용한 온라인 책 검색",
        path: "/books",
        icon: FaBook,
    },
];

function Home() {
    return (
        <Page>
            <Intro>
                <h1>My Project Dashboard</h1>
                <p>지금까지 구축한 포트폴리오 리스트입니다.</p>
            </Intro>

            <CardList>
                {menuItems.map(item => {
                    const Icon = item.icon;

                    return (
                        <Card to={item.path} key={item.path}>
                            <Icon />
                            <h2>{item.title}</h2>
                            <p>{item.description}</p>
                        </Card>
                    );
                })}
            </CardList>
        </Page>
    );
}

export default Home;
