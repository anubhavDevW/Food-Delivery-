import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineDining } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburgerBold } from "react-icons/pi";



export const categories = [
    {
        id: 1,
        name: "All",
        Image: <TiThSmallOutline />,
    }
    {
        id: 2,
        name: "Breakfast",
        Image: <MdOutlineFreeBreakfast />
    },
    {
        id: 3,
        name: "Soups",
        Image: <TbSoup />
    },
    {
        id: 4,
        name: "Pasta",
        Image: <CiBowlNoodles />
    },
    {
        id: 5,
        name: "Main_Course",
        Image: <MdOutlineDining />
    },
    {
        id: 6,
        name: "Pizza",
        Image: <GiFullPizza />
    },
    {
        id: 7,
        name: "Burger",
        Image: <PiHamburgerBold />
    },
]