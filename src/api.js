import { supabase } from './supabaseClient';

// Get all materials from the database
export async function getMaterials() {
  const { data, error } = await supabase
    .from('materials')
    .select(`
      *,
      profiles (
        full_name,
        username
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching materials:', error);
    return [];
  }
  
  return data.map(item => ({
    id: item.id,
    title: item.title,
    description: item.description,
    price: item.price,
    subject: item.subject,
    author: item.profiles?.full_name || 'Unknown Author',
    file_url: item.file_url,
    file_name: item.file_name,
    downloads: item.downloads,
    rating: item.rating,
    cover_image_url: item.cover_image_url,
    datePublished: new Date(item.created_at).toLocaleDateString()
  }));
}

// Get a single material by ID from the database
export async function getMaterialById(id) {
  const { data, error } = await supabase
    .from('materials')
    .select(`
      *,
      profiles (
        full_name,
        username
      )
    `)
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching material details:', error);
    return null;
  }
  
  return {
    id: data.id,
    title: data.title,
    description: data.description,
    price: data.price,
    subject: data.subject,
    author: data.profiles?.full_name || 'Unknown Author',
    file_url: data.file_url,
    file_name: data.file_name,
    downloads: data.downloads,
    rating: data.rating,
    cover_image_url: data.cover_image_url,
    datePublished: new Date(data.created_at).toLocaleDateString()
  };
}

// Upload a new material (file + database entry + optional cover image)
export async function uploadMaterial(file, metadata, coverFile) {
  if (!file) throw new Error('No file selected.');

  // 1. Upload the file to Supabase Storage bucket 'materials'
  const fileExt = file.name.split('.').pop();
  const uniqueName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
  const filePath = `${metadata.author_id}/${uniqueName}`;

  const { error: uploadError } = await supabase.storage
    .from('materials')
    .upload(filePath, file);

  if (uploadError) {
    throw uploadError;
  }

  // 2. Get the public URL for the file
  const { data: publicUrlData } = supabase.storage
    .from('materials')
    .getPublicUrl(filePath);

  // 3. Upload Cover Image (Optional)
  let coverPublicUrl = null;
  if (coverFile) {
    const coverExt = coverFile.name.split('.').pop();
    const coverUniqueName = `cover_${Math.random().toString(36).substring(2)}_${Date.now()}.${coverExt}`;
    const coverPath = `${metadata.author_id}/${coverUniqueName}`;

    const { error: coverUploadError } = await supabase.storage
      .from('materials')
      .upload(coverPath, coverFile);

    if (!coverUploadError) {
      const { data: coverUrlData } = supabase.storage
        .from('materials')
        .getPublicUrl(coverPath);
      coverPublicUrl = coverUrlData.publicUrl;
    }
  }

  // 4. Insert the metadata into the database
  const { data, error } = await supabase
    .from('materials')
    .insert([
      {
        title: metadata.title,
        price: parseFloat(metadata.price),
        subject: metadata.subject,
        description: metadata.description,
        author_id: metadata.author_id,
        file_url: publicUrlData.publicUrl,
        file_name: file.name,
        cover_image_url: coverPublicUrl
      }
    ])
    .select();

  if (error) {
    throw error;
  }

  return data[0];
}

// Get all threads from the database
export async function getThreadsFromDB() {
  const { data, error } = await supabase
    .from('threads')
    .select(`
      *,
      profiles (
        full_name
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching threads:', error);
    return [];
  }
  
  return data.map(item => {
    // Format timestamp
    const date = new Date(item.created_at);
    const now = new Date();
    const diff = Math.floor((now - date) / 60000); // difference in minutes
    let timeStr = 'Just now';
    if (diff > 60 * 24) timeStr = `${Math.floor(diff / (60 * 24))}d ago`;
    else if (diff > 60) timeStr = `${Math.floor(diff / 60)}h ago`;
    else if (diff > 0) timeStr = `${diff}m ago`;

    return {
      id: item.id,
      title: item.title,
      content: item.content,
      author: item.profiles?.full_name || 'Unknown Author',
      author_id: item.author_id,
      major: item.major,
      time: timeStr,
      replies: 0 // Mock replies for now
    };
  });
}

// Create a new thread in the database
export async function createThreadInDB(threadData) {
  const { data, error } = await supabase
    .from('threads')
    .insert([
      {
        title: threadData.title,
        content: threadData.content,
        major: threadData.major,
        author_id: threadData.author_id
      }
    ])
    .select();

  if (error) {
    throw error;
  }

  return data[0];
}

// Update an existing thread in the database
export async function updateThreadInDB(id, threadData) {
  const { data, error } = await supabase
    .from('threads')
    .update({
      title: threadData.title,
      content: threadData.content,
      major: threadData.major
    })
    .eq('id', id)
    .select();

  if (error) {
    throw error;
  }

  return data[0];
}

// Get all reviews for a material
export async function getReviews(productId) {
  const { data, error } = await supabase
    .from('reviews')
    .select(`
      *,
      profiles (
        full_name
      )
    `)
    .eq('product_id', productId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }

  return data.map(item => ({
    id: item.id,
    rating: item.rating,
    comment: item.comment,
    author: item.profiles?.full_name || 'Anonymous',
    author_id: item.user_id,
    date: new Date(item.created_at).toLocaleString([], { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }));
}

// Submit a new review (or update existing)
export async function submitReview(productId, userId, rating, comment) {
  // First check if user already has a review to get its ID for a proper update
  const { data: existingReview } = await supabase
    .from('reviews')
    .select('id')
    .eq('product_id', productId)
    .eq('user_id', userId)
    .single();

  let result;
  if (existingReview) {
    result = await supabase
      .from('reviews')
      .update({ rating: parseInt(rating), comment: comment })
      .eq('id', existingReview.id)
      .select();
  } else {
    result = await supabase
      .from('reviews')
      .insert([{ product_id: productId, user_id: userId, rating: parseInt(rating), comment: comment }])
      .select();
  }

  if (result.error) {
    throw result.error;
  }

  return result.data[0];
}

// Record a sale to update downloads and earnings
export async function recordSale(materialId, quantity) {
  const { data: material, error: fetchError } = await supabase
    .from('materials')
    .select('downloads')
    .eq('id', materialId)
    .single();

  if (fetchError) throw fetchError;

  const newDownloads = (material.downloads || 0) + quantity;
  const { error: updateError } = await supabase
    .from('materials')
    .update({ downloads: newDownloads })
    .eq('id', materialId);

  if (updateError) throw updateError;
}
