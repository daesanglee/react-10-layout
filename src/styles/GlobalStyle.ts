
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    body {
        background-color: ${props => props.theme.color.background};
        color: ${props => props.theme.color.text};
        transition: background-color 0.2s, color 0.2s;
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    button {
        color: inherit;
    }
`;

export default GlobalStyle;
