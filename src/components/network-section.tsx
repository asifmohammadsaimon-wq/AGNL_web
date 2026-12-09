export function NetworkSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-4 inline-flex h-[44px] w-[236px] items-center justify-center whitespace-nowrap rounded-full bg-white/[0.12] text-base font-normal text-[#201D1D]/80 shadow-[6px_6px_12px_0px_rgba(0,0,0,0.06)]">
              Agrigate Network Model
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Connecting Farmers For Growth And Success
            </h2>
          </div>

          <div className="bg-[rgba(170, 31, 6, 1)] p-6 rounded-2xl">
            <p className="text-gray-700">
              We bring together farmers, agri-input providers, buyers, and
              support partners into one connected system. Everyone plays a role
              in helping farmers succeed.
            </p>
          </div>
        </div>

        <div className="mt-16 relative">
          <div
            className="w-full h-96 bg-cover bg-center rounded-3xl"
            style={{ backgroundImage: "url('/images/network-model.jpg')" }}
          />
        </div>
      </div>
    </section>
  );
}
