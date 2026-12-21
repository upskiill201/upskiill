/** Browser preview only: a picked photo is a blob address there. */
export const fileFrom = async (uri: string): Promise<Blob> => (await fetch(uri)).blob();

export const keepPicture = async (url: string, _name: string): Promise<string> => url;
