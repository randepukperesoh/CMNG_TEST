import asyncio

from sqlalchemy import delete

from core.database import db_helper
from models import Activity, Building, Organization, OrganizationPhone
from models.organization import organization_activity_table


async def clear_demo_data(session):
    await session.execute(delete(organization_activity_table))
    await session.execute(delete(OrganizationPhone))
    await session.execute(delete(Organization))
    await session.execute(delete(Activity))
    await session.execute(delete(Building))
    await session.flush()


async def seed():
    async with db_helper.session_factory() as session:
        await clear_demo_data(session)

        buildings = [
            Building(
                address="г. Ростов-на-Дону, ул. Ленина, 1",
                latitude=47.2221,
                longitude=39.7203,
            ),
            Building(
                address="г. Ростов-на-Дону, ул. Текучева, 15",
                latitude=47.2313,
                longitude=39.7015,
            ),
            Building(
                address="г. Ростов-на-Дону, пр. Буденновский, 45",
                latitude=47.2196,
                longitude=39.7072,
            ),
            Building(
                address="г. Ростов-на-Дону, ул. Большая Садовая, 88",
                latitude=47.2255,
                longitude=39.7244,
            ),
            Building(
                address="г. Ростов-на-Дону, пер. Газетный, 32",
                latitude=47.2184,
                longitude=39.7158,
            ),
        ]

        session.add_all(buildings)
        await session.flush()

        food = Activity(name="Еда")
        meat = Activity(name="Мясная продукция", parent=food)
        sausages = Activity(name="Колбасы", parent=meat)
        dairy = Activity(name="Молочная продукция", parent=food)
        cheese = Activity(name="Сыры", parent=dairy)
        bakery = Activity(name="Выпечка", parent=food)
        bread = Activity(name="Хлеб", parent=bakery)

        auto = Activity(name="Автомобили")
        trucks = Activity(name="Грузовые", parent=auto)
        service = Activity(name="Сервис", parent=auto)
        tires = Activity(name="Шины", parent=auto)

        medicine = Activity(name="Медицина")
        dentistry = Activity(name="Стоматология", parent=medicine)
        diagnostics = Activity(name="Диагностика", parent=medicine)

        it = Activity(name="IT")
        software = Activity(name="Разработка ПО", parent=it)
        support = Activity(name="Техническая поддержка", parent=it)

        activities = [
            food,
            meat,
            sausages,
            dairy,
            cheese,
            bakery,
            bread,
            auto,
            trucks,
            service,
            tires,
            medicine,
            dentistry,
            diagnostics,
            it,
            software,
            support,
        ]

        session.add_all(activities)
        await session.flush()

        organizations = [
            Organization(
                name="ООО «Рога и Копыта»",
                building_id=buildings[0].id,
                activities=[meat, dairy],
                phones=[
                    OrganizationPhone(phone_number="+7 863 200-10-01"),
                    OrganizationPhone(phone_number="+7 900 111-10-01"),
                ],
            ),
            Organization(
                name="Мясной двор",
                building_id=buildings[0].id,
                activities=[sausages],
                phones=[OrganizationPhone(phone_number="+7 863 200-10-02")],
            ),
            Organization(
                name="Сырная лавка",
                building_id=buildings[0].id,
                activities=[cheese],
                phones=[OrganizationPhone(phone_number="+7 863 200-10-03")],
            ),
            Organization(
                name="АвтоСервис 24",
                building_id=buildings[1].id,
                activities=[service],
                phones=[
                    OrganizationPhone(phone_number="+7 863 200-20-01"),
                    OrganizationPhone(phone_number="+7 900 222-20-01"),
                ],
            ),
            Organization(
                name="Грузовик Юг",
                building_id=buildings[1].id,
                activities=[trucks],
                phones=[OrganizationPhone(phone_number="+7 863 200-20-02")],
            ),
            Organization(
                name="Шинный центр Дон",
                building_id=buildings[1].id,
                activities=[tires],
                phones=[OrganizationPhone(phone_number="+7 863 200-20-03")],
            ),
            Organization(
                name="Диагностика Плюс",
                building_id=buildings[2].id,
                activities=[diagnostics],
                phones=[OrganizationPhone(phone_number="+7 863 200-30-01")],
            ),
            Organization(
                name="Стоматология Улыбка",
                building_id=buildings[2].id,
                activities=[dentistry],
                phones=[OrganizationPhone(phone_number="+7 863 200-30-02")],
            ),
            Organization(
                name="Медцентр Северный",
                building_id=buildings[2].id,
                activities=[medicine, diagnostics],
                phones=[OrganizationPhone(phone_number="+7 863 200-30-03")],
            ),
            Organization(
                name="Софт Лаб",
                building_id=buildings[3].id,
                activities=[software],
                phones=[
                    OrganizationPhone(phone_number="+7 863 200-40-01"),
                    OrganizationPhone(phone_number="+7 900 444-40-01"),
                ],
            ),
            Organization(
                name="АйТи Поддержка",
                building_id=buildings[3].id,
                activities=[support],
                phones=[OrganizationPhone(phone_number="+7 863 200-40-02")],
            ),
            Organization(
                name="Интегратор Юг",
                building_id=buildings[3].id,
                activities=[software, support],
                phones=[OrganizationPhone(phone_number="+7 863 200-40-03")],
            ),
            Organization(
                name="Пекарня Центральная",
                building_id=buildings[4].id,
                activities=[bakery, bread],
                phones=[OrganizationPhone(phone_number="+7 863 200-50-01")],
            ),
            Organization(
                name="Кофе и Булка",
                building_id=buildings[4].id,
                activities=[bakery],
                phones=[OrganizationPhone(phone_number="+7 863 200-50-02")],
            ),
            Organization(
                name="Фермерские продукты",
                building_id=buildings[4].id,
                activities=[food, dairy, meat],
                phones=[
                    OrganizationPhone(phone_number="+7 863 200-50-03"),
                    OrganizationPhone(phone_number="+7 900 555-50-03"),
                ],
            ),
        ]

        session.add_all(organizations)
        await session.commit()

    print("База успешно заполнена 15 организациями, зданиями и вложенными активностями!")


if __name__ == "__main__":
    asyncio.run(seed())
