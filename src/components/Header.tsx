
import styled from "styled-components";
import { Link, useLocation } from "react-router";
import { useContext } from "react";
import { ThemeContext } from "../contexts/theme/ThemeContext.tsx";
import {
    FaRocket,
    FaHome,
    FaCheckSquare,
    FaBitcoin,
    FaFilm,
    FaBook,
    FaMoon,
    FaSun,
} from "react-icons/fa";

const Head = styled.header`
    height: 64px;
    padding: 0 38px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: ${props => props.theme.color.background};
    border-bottom: none;
`;

const Logo = styled(Link)`
    display: flex;
    align-items: center;
    gap: 10px;
    color: #1976d2 !important;
    font-size: 22px;
    font-weight: 700;
    white-space: nowrap;

    svg {
        color: #1976d2 !important;
        fill: #1976d2 !important;
    }
`;

const Nav = styled.nav`
    display: flex;
    align-items: center;
    gap: 8px;
`;

const MenuLink = styled(Link)<{ $active: boolean }>`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 15px;
    border-radius: 9px;

    color: ${props => (props.$active ? "#1976d2" : "#888888")} !important;
    background-color: ${props => (props.$active ? "#f1f3f5" : "transparent")};

    font-size: 14px;
    font-weight: ${props => (props.$active ? "700" : "400")};

    svg,
    svg * {
        color: ${props => (props.$active ? "#1976d2" : "#888888")} !important;
        fill: ${props => (props.$active ? "#1976d2" : "#888888")} !important;
    }

    &:hover {
        color: #1976d2 !important;
        background-color: #f1f3f5;

        svg,
        svg * {
            color: #1976d2 !important;
            fill: #1976d2 !important;
        }
    }
`;

const ThemeButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    padding: 8px 17px;
    border: 1px solid #e5e5e5;
    border-radius: 30px;

    background-color: ${props => props.theme.color.muted};
    cursor: pointer;
    font-size: 13px;
    font-weight: 600;

    svg {
        color: #f39c12;
    }
`;

const menuItems = [
    { title: "Home", path: "/", icon: FaHome },
    { title: "Todo", path: "/todo", icon: FaCheckSquare },
    { title: "Coin", path: "/coin", icon: FaBitcoin },
    { title: "Movie", path: "/movie", icon: FaFilm },
    { title: "Rocket", path: "/rocket", icon: FaRocket },
    { title: "Book", path: "/books", icon: FaBook },
];

function Header() {
    const themeContext = useContext(ThemeContext);
    const location = useLocation();

    if (!themeContext) {
        throw new Error("Provider 안에서 사용해주세요!");
    }

    return (
        <Head>
            <Logo to="/">
                <FaRocket size={22} />
                My Universe
            </Logo>

            <Nav>
                {menuItems.map(item => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;

                    return (
                        <MenuLink to={item.path} key={item.path} $active={active}>
                            <Icon />
                            {item.title}
                        </MenuLink>
                    );
                })}
            </Nav>

            <ThemeButton onClick={themeContext.toggleTheme}>
                {themeContext.theme === "dark" ? (
                    <>
                        <FaSun />
                        라이트
                    </>
                ) : (
                    <>
                        <FaMoon />
                        다크
                    </>
                )}
            </ThemeButton>
        </Head>
    );
}

export default Header;
