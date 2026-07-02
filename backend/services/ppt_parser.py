"""
PPT Parser Service
Extracts all text content from PowerPoint (.pptx) files using python-pptx.
"""
from pptx import Presentation


def extract_text_from_pptx(file_path: str) -> str:
    """
    Extract all text from every slide in a PowerPoint file.
    
    Args:
        file_path: Path to the .pptx file
        
    Returns:
        Combined string of all slide text with slide separators
    """
    try:
        prs = Presentation(file_path)
        slides_text = []
        
        for i, slide in enumerate(prs.slides, start=1):
            slide_content = []
            for shape in slide.shapes:
                if shape.has_text_frame:
                    for paragraph in shape.text_frame.paragraphs:
                        text = paragraph.text.strip()
                        if text:
                            slide_content.append(text)
            
            if slide_content:
                slides_text.append(f"--- Slide {i} ---\n" + "\n".join(slide_content))
        
        if not slides_text:
            return "No text content found in the PowerPoint file."
        
        return "\n\n".join(slides_text)
    
    except Exception as e:
        raise Exception(f"Failed to parse PowerPoint file: {str(e)}")


def get_slide_count(file_path: str) -> int:
    """
    Get the total number of slides in a PowerPoint file.
    
    Args:
        file_path: Path to the .pptx file
        
    Returns:
        Number of slides
    """
    try:
        prs = Presentation(file_path)
        return len(prs.slides)
    except Exception as e:
        raise Exception(f"Failed to read slide count: {str(e)}")