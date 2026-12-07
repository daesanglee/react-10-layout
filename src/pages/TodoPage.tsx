
import { useState } from "react";
import styled from "styled-components";
import { Main } from "../styles/styles.tsx";
import { FaPlus, FaTrash, FaCheck } from "react-icons/fa";

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

const Page = styled(Main)`
    padding: 30px 38px;
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 24px;
    background-color: ${props => props.theme.color.background};

    @media (max-width: 800px) {
        grid-template-columns: 1fr;
    }
`;

const TodoContainer = styled.section`
    padding: 28px;
    background-color: ${props => props.theme.color.muted};
    border-radius: 16px;
    min-height: 400px;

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

const InputArea = styled.div`
    display: flex;
    gap: 10px;
    margin-bottom: 25px;

    input {
        flex: 1;
        min-width: 0;
        padding: 13px 15px;
        border: none;
        outline: none;
        border-radius: 8px;
        background-color: ${props => props.theme.color.background};
        color: ${props => props.theme.color.text};
        font-size: 14px;
    }

    input::placeholder {
        color: ${props => props.theme.color.text};
        opacity: 0.45;
    }

    button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        padding: 0 18px;
        border: none;
        border-radius: 8px;
        background-color: ${props => props.theme.color.primary};
        color: white;
        cursor: pointer;
        font-weight: 600;
    }
`;

const TodoList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 10px;
    list-style: none;
`;

const TodoItem = styled.li`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 15px;
    border-radius: 9px;
    background-color: ${props => props.theme.color.background};

    .todo-text {
        flex: 1;
        min-width: 0;
        color: ${props => props.theme.color.text};
        font-size: 14px;
        overflow-wrap: anywhere;
    }

    .completed {
        text-decoration: line-through;
        opacity: 0.45;
    }

    button {
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        background: transparent;
        cursor: pointer;
    }

    .check-button {
        width: 23px;
        height: 23px;
        border: 1px solid ${props => props.theme.color.primary};
        border-radius: 6px;
        color: white;
    }

    .checked {
        background-color: ${props => props.theme.color.primary};
    }

    .delete-button {
        color: #e57373;
        padding: 5px;
    }
`;

const EmptyMessage = styled.p`
    padding: 35px 0;
    color: ${props => props.theme.color.text};
    opacity: 0.5;
    text-align: center;
    font-size: 14px;
`;

const SidePanel = styled.aside`
    min-height: 300px;
    padding: 25px;
    border-radius: 16px;
    background-color: ${props => props.theme.color.muted};

    h2 {
        color: ${props => props.theme.color.text};
        font-size: 18px;
        margin-bottom: 20px;
    }

    p {
        color: ${props => props.theme.color.text};
        opacity: 0.6;
        font-size: 14px;
        margin-bottom: 12px;
    }

    strong {
        color: ${props => props.theme.color.primary};
    }
`;

function TodoPage() {
    const [todo, setTodo] = useState("");
    const [list, setList] = useState<Todo[]>([]);

    const addTodo = () => {
        const text = todo.trim();

        if (!text) {
            return;
        }

        const newTodo: Todo = {
            id: Date.now(),
            text: text,
            completed: false,
        };

        setList(prev => [...prev, newTodo]);
        setTodo("");
    };

    const toggleTodo = (id: number) => {
        setList(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, completed: !item.completed }
                    : item,
            ),
        );
    };

    const deleteTodo = (id: number) => {
        setList(prev => prev.filter(item => item.id !== id));
    };

    const completedCount = list.filter(item => item.completed).length;

    return (
        <Page>
            <TodoContainer>
                <h1>Todo List</h1>
                <p>오늘 해야 할 일을 하나씩 완료해 보세요.</p>

                <InputArea>
                    <input
                        type="text"
                        placeholder="오늘 할 일을 입력하세요"
                        value={todo}
                        onChange={event => setTodo(event.target.value)}
                        onKeyDown={event => {
                            if (event.key === "Enter") {
                                addTodo();
                            }
                        }}
                    />

                    <button onClick={addTodo}>
                        <FaPlus />
                        추가
                    </button>
                </InputArea>

                {list.length === 0 ? (
                    <EmptyMessage>아직 등록된 할 일이 없습니다.</EmptyMessage>
                ) : (
                    <TodoList>
                        {list.map(item => (
                            <TodoItem key={item.id}>
                                <button
                                    className={`check-button ${item.completed ? "checked" : ""}`}
                                    onClick={() => toggleTodo(item.id)}
                                    aria-label="완료 상태 변경"
                                >
                                    {item.completed && <FaCheck size={12} />}
                                </button>

                                <span
                                    className={`todo-text ${item.completed ? "completed" : ""}`}
                                >
                                    {item.text}
                                </span>

                                <button
                                    className="delete-button"
                                    onClick={() => deleteTodo(item.id)}
                                    aria-label="할 일 삭제"
                                >
                                    <FaTrash />
                                </button>
                            </TodoItem>
                        ))}
                    </TodoList>
                )}
            </TodoContainer>

            <SidePanel>
                <h2>오늘의 할 일</h2>
                <p>
                    전체 할 일 <strong>{list.length}개</strong>
                </p>
                <p>
                    완료한 일 <strong>{completedCount}개</strong>
                </p>
                <p>
                    남은 일 <strong>{list.length - completedCount}개</strong>
                </p>
            </SidePanel>
        </Page>
    );
}

export default TodoPage;
