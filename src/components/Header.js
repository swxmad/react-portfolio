import './Header.css'

function Header() {
    return (
        <div className="Header">
            <p>Голосняк Юлия</p>
            <div className={styles.nav}>
                <li>Каталог</li>
                <li>Скидки</li>
                <li>Отзывы</li>
                <li>Контакты</li>
                <li>Оферта</li>
                <li>Информация для клиента</li>
            </div>
        </div>
    );
}

export default Header;
