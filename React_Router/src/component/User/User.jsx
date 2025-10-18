import { useParams } from "react-router-dom";
export default function User() {
    let { ID } = useParams()
    return (
        <>
            <section className='bg-gray-600 text-white text-3xl p-4'>
                User: {ID}
            </section>
        </>
    );
};