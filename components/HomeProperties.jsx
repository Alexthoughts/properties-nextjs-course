import PropertyCard from './PropertyCard';
import Link from 'next/link';
import connectDB from '@/config/database';
import Property from '@/models/Property';

const HomeProperties = async () => {
    await connectDB();
    const recentProperties = await Property.find({})
        .sort({ createdAt: -1 }) //sort by most recent
        .limit(3) //limit to 3 properties
        .lean(); //lean() to get plain JS objects instead of Mongoose documents

    return (
        <>
            <section className="px-4 py-6">
                <div className="container-xl lg:container m-auto px-4 py-6">
                    <h2 className="text-3xl font-bold text-blue-500 mb-6">Recent Properties</h2>
                    {recentProperties.length === 0 ? (
                        <p>No properties found.</p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {recentProperties.map((property) => (
                                <PropertyCard key={property._id} property={property} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="m-auto max-w-lg my-6 px-6">
                <Link
                    href={'/properties'}
                    className="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
                >
                    View all properties
                </Link>
            </section>
        </>
    );
};

export default HomeProperties;
