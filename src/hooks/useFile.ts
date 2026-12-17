import { useState } from 'react';
import { Services } from '../services';
import type { ErrorObject } from '../types';

export const useFile = (type: string = 'image') => {
	const abortController = new AbortController();

	const [fileUrl, setFileUrl] = useState<string | undefined>(undefined);
	const [isLoading, setIsLoading] = useState(false);
	const [errorMessage, setErrorMessage] = useState('');

	const handleFileChange = async (file: File | undefined) => {
		if (!file) return;
		setIsLoading(true);

		const {store, storeDoc}  = Services.FileService;
		const fileStore = type === 'image' ? store : storeDoc;

		try {
			const formData = new FormData();
			formData.append(type, file);

			const {image_url, file_url} = await fileStore(
				formData, abortController.signal);

			setFileUrl(image_url ?? file_url);
		} catch(error) {
			const err = error as ErrorObject;
			if (!('message' in err)) return;
			setErrorMessage(err.message as string);
		} finally {
			setIsLoading(false);
		}
	}

	return {
		fileUrl,
		isLoading,
		errorMessage,
		handleFileChange,
		setFileUrl,
	}
}