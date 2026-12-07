import { Card, CardContent } from "@/components/ui/card";

export default function LokasiKami() {
    return (
        <Card className="border-gray-100 shadow-sm">
            <CardContent className="p-6">
                <div className="text-center">
                    <h2 className="text-lg font-bold text-sky-600">Lokasi Kami</h2>
                    <p className="mt-1 text-xs text-gray-500">
                        Temukan lokasi kami melalui peta berikut
                    </p>
                </div>

                <div className="mt-5 overflow-hidden rounded-2xl border border-gray-100">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d894.0777303995699!2d112.60623786953715!3d-7.900061671130527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7881c2c4637501%3A0x10433eaf1fb2fb4c!2sHummatech%20%2F%20Hummasoft%20(PT%20Humma%20Teknologi%20Indonesia)!5e1!3m2!1sid!2sus!4v1796256701399!5m2!1sid!2sus"
                        width="100%"
                        height="360"
                        style={{ border: 0 }}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full"
                        title="Lokasi PT"
                    />
                </div>
            </CardContent>
        </Card>
    );
}