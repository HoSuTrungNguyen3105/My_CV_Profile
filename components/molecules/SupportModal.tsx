'use client';
import Modal, { ModalProps } from '../atoms/Modal';
import Image from 'next/image';
import { useState } from 'react';

// The real bank QR lives in the codebase at public/files/bank-qr.png
// (served at /files/bank-qr.png). Until that file is added, the bundled
// sample at /files/bank-qr.svg is shown as a fallback.
const BANK_QR_URL = '/files/bank-qr.png';
const BANK_QR_SAMPLE_URL = '/files/bank-qr.svg';

export default function SupportModal({ isOpen, onClose }: Omit<ModalProps, 'children'>) {
	const [qrSrc, setQrSrc] = useState(BANK_QR_URL);
	return (
		<Modal title="Support me" isOpen={isOpen} onClose={onClose} className="space-y-4" snapPoints={[0, 0.5, 0.75, 1]} initialSnap={3}>
			<p className="text-muted-foreground text-left mb-2">
				If you find my projects useful, consider supporting my work. Scan the bank QR code below to buy me a coffee — thank you!
			</p>

			<div className="flex flex-col items-center gap-3">
				<div className="bg-white p-3 rounded-xl shadow-sm">
					<Image
						src={qrSrc}
						onError={() => {
							if (qrSrc !== BANK_QR_SAMPLE_URL) setQrSrc(BANK_QR_SAMPLE_URL);
						}}
						alt="Bank QR code"
						width={260}
						height={260}
						className="w-[260px] h-auto rounded"
						unoptimized
					/>
				</div>
				<div className="text-center">
					<div className="font-medium text-md text-gray-700 dark:text-gray-200">
						HO SU TRUNG NGUYEN
					</div>
					<div className="text-sm text-gray-600 dark:text-gray-300">
						Quét mã QR ngân hàng để hỗ trợ tôi · Scan to support me
					</div>
				</div>
			</div>
		</Modal>
	);
}
